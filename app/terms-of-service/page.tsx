import LegalPageLayout from "@/components/layout/LegalPageLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "",
};

export default function TermsOfService() {
  return (
    <LegalPageLayout
      sections={[
        {
          number: 1,
          heading: "Acceptance of Terms",
          body: "By accessing or using the products and services provided by Extension Africa Consulting Ltd (we, our, us), you agree to comply with and be bound by these Terms of Use. If you do not agree with these terms, you may not access or use our services.",
        },
        {
          number: 2,
          heading: "Changes to Terms",
          body: "We reserve the right to update these Terms of Use at any time. Changes will be posted on our website, and your continued use of our services following such updates constitutes your acceptance of the new terms.",
        },
        {
          number: 3,
          heading: "Use of Our Services",
          body: "",
          list: [
            "You agree to use our services only for lawful purposes.",
            "You must not misuse our services to interfere with or disrupt other users or our infrastructure.",
            "You are responsible for maintaining the confidentiality of your account and password.",
          ],
        },
        {
          number: 4,
          heading: "Intellectual Property",
          body: "All content, trademarks, logos, and intellectual property displayed or made available through our services are owned by or licensed to Extension Africa.",
          list: [
            "You may not use, reproduce, or distribute any content without our prior written permission.",
          ],
        },
        {
          number: 5,
          heading: "Limitation of Liability",
          body: "To the fullest extent permitted by law, Extension Africa shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use our services.",
        },

        {
          number: 6,
          heading: "Termination",
          body: "We may suspend or terminate your access to our services at any time if we believe you have violated these Terms of Use or engaged in conduct that harms our business, users, or reputation.",
        },
        {
          number: 7,
          heading: "Governing Law",
          body: "These terms shall be governed by and interpreted in accordance with the laws of Nigeria, without regard to its conflict of law principles.",
        },
        {
          number: 8,
          heading: "Contact Us",
          body: "If you have any questions about these Terms of Use, please reach out: Extension Africa Consulting Ltd, info@extensionafrica.com",
        },
      ]}
    />
  );
}
