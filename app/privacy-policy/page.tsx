import LegalPageLayout from "@/components/layout/LegalPageLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "",
};

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      sections={[
        {
          number: 1,
          heading: "Introduction",
          body: "This Privacy Policy explains how Extension Africa Consulting Ltd. collects, uses, and processes your personal data when using our website, web application, mobile app, and email communications Products and Services.",
        },
        {
          number: 2,
          heading: "Data We Collect",
          body: "We may collect:",
          list: [
            "Information you give us: Personal details (email, name, ID, etc.) you provide when using our services.",
            "Information we collect: Device data, transaction history, and technical activity like IP address and browser type.",
            "Information from third parties: Data from banks, payment providers, or other services you interact with.",
            "Social network data: If you sign in using Facebook, Google, Apple ID, or similar providers.",
            "Sensitive data: Biometric data (e.g., face scans) for identity verification purposes.",
            "Location data: Precise or approximate location to provide location-based features. You can disable this in your device settings at any time.",
          ],
        },
        {
          number: 3,
          heading: "How We Use Information",
          body: "Information may be used to:",
          list: [
            "Provide and manage our Products and Services",
            "Comply with legal obligations and prevent fraud",
            "Improve and personalise our services",
            "Improve and personalise our services",
            "Provide location-based services such as farm field mapping and location-based advisory services",
          ],
        },
        {
          number: 4,
          heading: "Sharing Your Data",
          body: "We may share your data with trusted third parties including service providers, regulators, or legal bodies only as required and with proper safeguards in place.",
        },
        {
          number: 5,
          heading: "Data Retention",
          body: "We keep your data only as long as necessary for the purposes set out in this policy, or as required by applicable law.",
        },
        {
          number: 6,
          heading: "Your Rights",
          body: "You have the right to access, correct, delete, or restrict your data. You can also object to processing or request portability. Contact us at info@extensionafrica.com to exercise these rights.",
        },
        {
          number: 7,
          heading: "Cookies",
          body: "We use cookies to improve your experience. View our separate Cookie Policy for full details.",
        },
        {
          number: 8,
          heading: "Changes to This Policy",
          body: "We may update this policy occasionally. The latest version will always be available on our website.",
        },
        {
          number: 9,
          heading: "Contact Us",
          body: "If you have any questions or concerns about this policy, please contact our Data Protection Officer:, please contact us at info@extensionafrica.com.",
        },
      ]}
    />
  );
}
