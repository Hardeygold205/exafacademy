"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Sprout,
  Users,
  ArrowUpRight,
} from "lucide-react";

const stages = [
  {
    id: 1,
    stage: "01",
    title: "Undergraduate Students",
    subtitle: "Planting the Seeds",
    description:
      "Unsure about your career path in agricultural business? Build foundational knowledge to kickstart your journey while you study.",
    image: "/IMG_1.jpg",
    link: "/under-graduate",
    icon: Sprout,
    tags: ["Mentorship", "Internships"],
    stemHeight: "md:h-16",
  },
  {
    id: 2,
    stage: "02",
    title: "Recent Graduates",
    subtitle: "Cultivating Growth",
    description:
      "Bridge the gap between academic theory and practical industry requirements with our intensive, hands-on bootcamps.",
    image: "/IMG_9533.jpg",
    link: "/recent-graduate",
    icon: GraduationCap,
    tags: ["Job Placement", "Skill Building"],
    stemHeight: "md:h-32",
  },
  {
    id: 3,
    stage: "03",
    title: "Agribusiness Professionals",
    subtitle: "Harvesting Success",
    description:
      "Already in the field? Sharpen your management capabilities and expand your network to scale commercial operations.",
    image: "/FIRMEX_IMG1.jpg",
    link: "/agribusiness",
    icon: Briefcase,
    tags: ["Networking", "Advanced Certs"],
    stemHeight: "md:h-48",
  },
  {
    id: 4,
    stage: "04",
    title: "Shaping The Future",
    subtitle: "Ecosystem Impact",
    description:
      "Join the network building the largest community of reliable, tech-enabled Extension Agents across the continent.",
    image: "/IMG_8382.jpg",
    link: "/ecosystem",
    icon: Users,
    tags: ["Community", "Impact"],
    stemHeight: "md:h-64",
  },
];

function GrowthStageCard({
  data,
  index,
  scrollYProgress,
}: {
  data: (typeof stages)[0];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = index * 0.16;
  const end = start + 0.35;
  const rawGrowth = useTransform(scrollYProgress, [start, end], [0, 1], {
    clamp: true,
  });
  const growth = useSpring(rawGrowth, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.001,
  });
  const Icon = data.icon;

  return (
    <div className="flex flex-col items-center">
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: index * 0.08 }}
        className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#132A1D]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
        {/* Image Header */}
        <div className="relative h-40 w-full overflow-hidden">
          <Image
            src={data.image}
            alt={data.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#132A1D]/85 via-[#132A1D]/25 to-transparent" />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#132A1D] backdrop-blur-xs">
              STAGE {data.stage}
            </span>
          </div>

          <p className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-[#E5D3B3]">
            {data.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-bold leading-snug text-[#132A1D]">
            {data.title}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
            {data.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {data.tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-[#F3EDE0] px-2.5 py-1 text-[11px] font-medium text-[#132A1D]">
                {tag}
              </span>
            ))}
          </div>

          <Link
            href={data.link}
            className="mt-5 inline-flex items-center justify-between border-t border-gray-100 pt-3.5 text-sm font-semibold text-[#132A1D] transition-colors group-hover:text-emerald-800">
            <span>Explore Track</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#132A1D]/5 transition-colors group-hover:bg-[#132A1D] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </motion.article>

      {/* Growing Stem (Desktop) */}
      <div
        className={`relative hidden w-1 ${data.stemHeight} overflow-hidden bg-[#132A1D]/10 md:block`}>
        <motion.div
          style={{ scaleY: growth, transformOrigin: "bottom" }}
          className="absolute inset-0 bg-linear-to-t from-[#132A1D] to-emerald-600"
        />
      </div>

      {/* Seed / Node */}
      <div className="relative z-10 mt-4 flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#F3EDE0] bg-[#132A1D] text-white shadow-md md:-mt-2">
        <Icon className="h-4 w-4" />
      </div>
    </div>
  );
}

export default function Programs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center center"],
  });

  return (
    <section
      ref={containerRef}
      className="overflow-hidden bg-[#FAF8F3] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center md:mb-20">
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#132A1D] md:text-5xl">
            Our Academy Programs
          </h2>
          <p className="mt-4 text-base text-gray-600 md:text-lg">
            Whether you are just planting the seed or scaling commercial
            operations, there is a clear pathway built for your stage.
          </p>
        </div>

        {/* Staircase Grid */}
        <div className="relative">
          {/* Ground Line */}
          <div className="absolute right-0 bottom-5 left-0 hidden h-0.5 bg-linear-to-r from-transparent via-[#132A1D]/25 to-transparent md:block" />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-5">
            {stages.map((item, index) => (
              <GrowthStageCard
                key={item.id}
                data={item}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 rounded-md bg-primary px-6 py-12 text-center text-white shadow-xl sm:px-12 md:mt-24">
          <h3 className="text-2xl font-bold md:text-3xl">
            Not sure where you fit in?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/80 md:text-lg">
            Don&apos;t belong to any of the stages above? Register now to
            explore our self-study agribusiness course library.
          </p>
          <Link
            href="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-white
             px-8 py-3.5 text-sm font-bold text-[#132A1D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
            Get Started Today
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
