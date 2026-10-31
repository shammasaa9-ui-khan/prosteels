import type { Metadata } from "next";
import WhyChooseUs from "@/components/home/why-we-chose";

export const metadata: Metadata = {
  title: "Why Choose PROSTEELS | Building Materials Malappuram",
  description:
    "Discover why PROSTEELS is Malappuram's most trusted steel and building materials supplier — unmatched quality, competitive pricing, and fast site delivery.",
  alternates: {
    canonical: "https://PROSTEELS.in/why-PROSTEELS",
  },
  openGraph: {
    title: "Why Choose PROSTEELS | Building Materials Malappuram",
    description:
      "See what makes PROSTEELS the preferred choice for TMT steel, roofing sheets, and construction materials across Malappuram.",
    url: "https://PROSTEELS.in/why-PROSTEELS",
    siteName: "PROSTEELS",
    locale: "en_IN",
    type: "website",
  },
};

export default function WhyPROSTEELSPage() {
  return (
    <main className="min-h-screen bg-white pt-24">
      <WhyChooseUs />
    </main>
  );
}

