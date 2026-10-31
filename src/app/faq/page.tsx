import type { Metadata } from "next";
import FAQ from "@/components/home/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | PROSTEELS",
  description:
    "Find answers to common questions about PROSTEELS — building materials, steel products, delivery, pricing, and more across Malappuram, Kerala.",
  alternates: {
    canonical: "https://PROSTEELS.in/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | PROSTEELS",
    description:
      "Get answers to your questions about PROSTEELS products, delivery, and services in Malappuram.",
    url: "https://PROSTEELS.in/faq",
    siteName: "PROSTEELS",
    locale: "en_IN",
    type: "website",
  },
};

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-white pt-24">
      <FAQ />
    </main>
  );
}

