"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Loader2,
  ArrowRight,
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { registerUser } from "@/lib/api";
import type { RegisterUserPayload } from "@/types/register-login";
import { registerSchema, loginSchema } from "@/types/validation";
import type { RegisterValues, LoginValues } from "@/types/validation";
import { countries } from "@/types/country";

const options = ["Student", "Extension Agent"];

const labelCls =
  "text-xs font-semibold text-stone-500 uppercase tracking-wider";
const inputCls =
  "h-11 bg-white border-stone-200 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-lg";
const selectCls =
  "h-11 data-[size=default]:h-11 w-full bg-white border-stone-200 focus:ring-emerald-500/20 rounded-lg";

const steps = [
  {
    title: "Personal",
    desc: "Tell us who you are.",
    fields: ["firstName", "lastName", "gender"],
  },
  {
    title: "Account",
    desc: "Set up your login details.",
    fields: ["username", "email", "emailConfirm", "password"],
  },
  {
    title: "Profile",
    desc: "Where do you learn and work?",
    fields: ["occupation", "school", "country", "city"],
  },
] as const;

function AuthLayout() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      email: "",
      emailConfirm: "",
      firstName: "",
      lastName: "",
      city: "",
      country: "",
      school: "",
      gender: "",
      occupation: "",
    },
  });

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const selectedCountry = registerForm.watch("country");

  const selectedOccupation = registerForm.watch("occupation");

  const [step, setStep] = useState(0);

  const isLastStep = step === steps.length - 1;

  const goNext = async () => {
    const valid = await registerForm.trigger([...steps[step].fields]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  async function onRegisterSubmit(values: RegisterValues) {
    setIsLoading(true);

    try {
      const payload: RegisterUserPayload = { ...values };
      const response = await registerUser(payload);

      if (response.success === false && response.warnings) {
        response.warnings.forEach((warning) => {
          const fieldName = warning.item as keyof RegisterValues;
          let displayMessage = warning.message.replace(/<[^>]*>?/gm, "");

          if (fieldName === "email") {
            displayMessage = "This email address is already registered.";
          } else if (fieldName === "username") {
            displayMessage = "This username already exists. choose another";
          } else {
            displayMessage = displayMessage.substring(0, 50);
          }

          registerForm.setError(fieldName, {
            type: "manual",
            message: displayMessage,
          });
        });
        const errorSteps = response.warnings
          .map((w) =>
            steps.findIndex((s) =>
              (s.fields as readonly string[]).includes(w.item),
            ),
          )
          .filter((i) => i >= 0);
        if (errorSteps.length) setStep(Math.min(...errorSteps));
        setIsLoading(false);
        return;
      }

      if (response.success === true) {
        router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
      } else {
        throw new Error("Registration failed. Please check your details.");
      }
    } catch (error) {
      setIsLoading(false);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.";

      registerForm.setError("root", {
        message: errorMessage,
      });
    }
  }

  async function onLoginSubmit(values: LoginValues) {
    setIsLoading(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(values),
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.error === "email_not_confirmed") {
          const emailForRedirect =
            result.email ||
            (values.username.includes("@") ? values.username : "");
          router.push(
            `/pending-confirm${emailForRedirect ? `?email=${encodeURIComponent(emailForRedirect)}` : ""}`,
          );
          return;
        }
        throw new Error(result.error || "Invalid credentials");
      }

      const email =
        result.email ??
        (values.username.includes("@") ? values.username : null);
      if (!email) {
        throw new Error(
          "Could not determine email for redirect. Please try logging in with your email.",
        );
      }

      const loginUrlRes = await fetch("/api/moodle-login-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const loginUrlData = await loginUrlRes.json();

      if (!loginUrlRes.ok) {
        throw new Error(
          loginUrlData.error || "Could not get login URL from Moodle",
        );
      }

      const loginUrl = loginUrlData.loginurl;
      if (!loginUrl) {
        throw new Error("No login URL returned from Moodle");
      }

      window.location.href = loginUrl;
    } catch (error) {
      setIsLoading(false);
      const errorMessage =
        error instanceof Error ? error.message : "Invalid username or password";

      loginForm.setError("root", {
        type: "manual",
        message: errorMessage,
      });
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-[#FDFCF8] text-stone-800 font-sans selection:bg-green-100">
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12 overflow-hidden h-screen sticky top-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bisi&musa.png"
            alt="Agriculture background"
            fill
            className="object-cover opacity-60 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/20 to-primary/50" />
        </div>

        {/* <div className="z-10 max-w-lg absolute right-0 left-0 flex-col mx-auto justify-center h-auto bottom-2 ">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Grow your knowledge. <br />
              <span className="text-emerald-200">Transform agriculture.</span>
            </h1>

            <p className="text-emerald-100/90 text-lg leading-relaxed">
              Join a new generation of farmers, students, and extension agents
              building smarter, more sustainable agricultural systems across
              Africa.
            </p>

            <div className="flex items-center gap-3 pt-4">
              <div className="flex -space-x-3">
                {["/IMG_1.jpg", "/IMG_2.jpg", "/IMG_3.jpg"].map((img, i) => (
                  <Image
                    key={i}
                    src={img}
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-full border-2 border-white"
                  />
                ))}
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white">
                  +4K
                </div>
              </div>
              <p className="text-emerald-200 text-sm">Learners across Africa</p>
            </div>
          </div>
        </div> */}
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 lg:p-20 overflow-y-auto">
        <div className="w-full max-w-[500px] space-y-8 pt-0 lg:pt-12">
          <div
            className={`text-center ${
              isLogin ? "mt-14 lg:mt-0" : "mt-16 lg:mt-0"
            } lg:text-left space-y-2`}>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900">
              {isLogin ? "Welcome back," : "Plant your roots"}
            </h2>
            <p className="text-stone-500">
              {isLogin
                ? "Enter your details to access your dashboard."
                : "Create an account to start your journey with us."}
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 bg-stone-100 rounded-xl sticky top-18 shadow-md z-40">
            <Link
              href="/login"
              className={`flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-all ${
                isLogin
                  ? "bg-primary text-white shadow-sm"
                  : "text-stone-500 hover:text-stone-900"
              }`}>
              Sign In
            </Link>
            <Link
              href="/register"
              className={`flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-all ${
                !isLogin
                  ? "bg-primary text-white shadow-sm"
                  : "text-stone-500 hover:text-stone-900"
              }`}>
              Register
            </Link>
          </div>

          {isLogin ? (
            <Form {...loginForm}>
              <form
                onSubmit={loginForm.handleSubmit(onLoginSubmit)}
                className="space-y-6">
                <FormField
                  control={loginForm.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-stone-700 font-medium">
                        Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your email"
                          {...field}
                          className="h-12 border-stone-300 focus:border-green-500 focus:ring-green-500 rounded-xl"
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={loginForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel className="text-stone-700 font-medium">
                          Password
                        </FormLabel>
                        <Link
                          href="https://lms.extensionafrica.com/login/forgot_password.php"
                          className="text-sm text-green-600 hover:text-green-700 hover:underline">
                          Forgot Password?
                        </Link>
                      </div>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            {...field}
                            className="h-12 border-stone-300 focus:border-green-500 focus:ring-green-500 rounded-xl pr-12"
                            disabled={isLoading}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors">
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-primary hover:bg-emerald-800 group text-white rounded-xl font-semibold text-base shadow-sm hover:shadow transition-all">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>

                {loginForm.formState.errors.root && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">
                      {loginForm.formState.errors.root.message}
                    </p>
                  </div>
                )}
              </form>
            </Form>
          ) : (
            <Form {...registerForm}>
              <form
                onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
                onKeyDown={(e) => {
                  // Enter should go to the next step, not submit early
                  if (
                    e.key === "Enter" &&
                    !isLastStep &&
                    (e.target as HTMLElement).tagName !== "BUTTON"
                  ) {
                    e.preventDefault();
                    goNext();
                  }
                }}
                className="space-y-6">
                {/* Stepper */}
                <ol className="flex items-center">
                  {steps.map((s, i) => (
                    <li
                      key={s.title}
                      className={`flex items-center ${
                        i < steps.length - 1 ? "flex-1" : ""
                      }`}>
                      <button
                        type="button"
                        disabled={i > step || isLoading}
                        onClick={() => setStep(i)}
                        className="flex items-center gap-2 disabled:cursor-default">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                            i < step
                              ? "bg-primary text-white"
                              : i === step
                                ? "bg-primary text-white ring-4 ring-primary/20"
                                : "bg-stone-200 text-stone-500"
                          }`}>
                          {i < step ? <Check className="h-4 w-4" /> : i + 1}
                        </span>
                        <span
                          className={`hidden text-sm font-medium sm:block ${
                            i <= step ? "text-stone-900" : "text-stone-400"
                          }`}>
                          {s.title}
                        </span>
                      </button>
                      {i < steps.length - 1 && (
                        <div
                          className={`mx-3 h-0.5 flex-1 rounded transition-colors ${
                            i < step ? "bg-primary" : "bg-stone-200"
                          }`}
                        />
                      )}
                    </li>
                  ))}
                </ol>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Step {step + 1} of {steps.length}
                  </p>
                  <p className="text-sm text-stone-500">{steps[step].desc}</p>
                </div>

                {/* Step content */}
                <div
                  key={step}
                  className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  {step === 0 && (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          control={registerForm.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                First Name
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="John"
                                  {...field}
                                  className={inputCls}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                Last Name
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Doe"
                                  {...field}
                                  className={inputCls}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={registerForm.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelCls}>Gender</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}>
                              <FormControl>
                                <SelectTrigger className={selectCls}>
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["Male", "Female", "Other"].map((c) => (
                                  <SelectItem key={c} value={c}>
                                    {c}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <FormField
                        control={registerForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelCls}>Username</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="farmer_john"
                                autoComplete="username"
                                {...field}
                                className={inputCls}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          control={registerForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>Email</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="john@farm.com"
                                  autoComplete="email"
                                  {...field}
                                  className={inputCls}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="emailConfirm"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                Confirm Email
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="Confirm email"
                                  {...field}
                                  className={inputCls}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelCls}>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="••••••••"
                                  autoComplete="new-password"
                                  {...field}
                                  className={`${inputCls} pr-11`}
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-stone-600">
                                  {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                  ) : (
                                    <Eye className="h-5 w-5" />
                                  )}
                                </button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          control={registerForm.control}
                          name="occupation"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                Occupation
                              </FormLabel>
                              <Select
                                onValueChange={(value) => {
                                  field.onChange(value);
                                  if (value === "Extension Agent") {
                                    registerForm.setValue("school", "");
                                  }
                                }}
                                value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={selectCls}>
                                    <SelectValue placeholder="Select" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {options.map((c) => (
                                    <SelectItem key={c} value={c}>
                                      {c}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="school"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                Institution
                                {selectedOccupation === "Student" && (
                                  <span className="ml-0.5 text-red-500">*</span>
                                )}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="University of Ibadan"
                                  {...field}
                                  disabled={selectedOccupation !== "Student"}
                                  className={`${inputCls} disabled:cursor-not-allowed disabled:opacity-50`}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          control={registerForm.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                Country
                              </FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}>
                                <FormControl>
                                  <SelectTrigger className={selectCls}>
                                    <SelectValue placeholder="Select" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="max-h-60">
                                  {countries.map((c) => (
                                    <SelectItem key={c} value={c}>
                                      {c}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelCls}>
                                City
                                {selectedCountry && (
                                  <span className="ml-0.5 text-red-500">*</span>
                                )}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Kano"
                                  {...field}
                                  disabled={!selectedCountry}
                                  className={`${inputCls} disabled:cursor-not-allowed disabled:opacity-50`}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </>
                  )}
                </div>

                {registerForm.formState.errors.root && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                    <p className="text-sm text-red-600">
                      {registerForm.formState.errors.root.message}
                    </p>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex gap-3 pt-2">
                  {step > 0 && (
                    <Button
                      key="back"
                      type="button"
                      variant="outline"
                      onClick={goBack}
                      disabled={isLoading}
                      className="h-12 rounded-xl border-stone-300 px-5 text-stone-600 hover:bg-stone-50 hover:text-stone-900">
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </Button>
                  )}

                  {isLastStep ? (
                    <Button
                      key="submit"
                      type="submit"
                      disabled={isLoading}
                      className="group flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white shadow-lg shadow-emerald-700/20 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
                      {isLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Creating...</span>
                        </>
                      ) : (
                        <>
                          Create Account
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      key="next"
                      type="button"
                      onClick={goNext}
                      className="group flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white shadow-sm hover:bg-emerald-800">
                      Continue
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          )}

          <div className="mt-8 pt-6 border-t border-stone-100 text-center">
            <p className="text-stone-500 text-sm">
              By clicking submit, you agree to our{" "}
              <Link
                href="/terms-of-service"
                className="underline decoration-stone-300 hover:text-emerald-700">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="underline decoration-stone-300 hover:text-emerald-700">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
