import type { Metadata } from "next";
import AboutCTA from "@/components/about/AboutCTA";
import AboutHero from "@/components/about/AboutHero";
import HowWeServe from "@/components/about/AboutHowWeWork";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import Quality from "@/components/about/AboutQuality";
import AboutStory from "@/components/about/AboutStory";
import ProductPortfolio from "@/components/about/ProductPortfolio";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About PROSTEELS | Leading Steel & Building Material Dealer in Kerala",
  description:
    "Learn about PROSTEELS, a trusted supplier of TMT steel bars, roofing sheets, GI/GP pipes, and MS structural steel in Malappuram, Kerala. Delivering quality & reliability across 3 branches.",
  alternates: {
    canonical: "https://PROSTEELS.in/about",
  },
  openGraph: {
    title: "About PROSTEELS | Steel & Building Material Dealer in Kerala",
    description:
      "Trusted stockist and supplier of structural steel, TMT rebars, and roofing materials in Malappuram, Kerala.",
    url: "https://PROSTEELS.in/about",
    siteName: "PROSTEELS",
    type: "website",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About PROSTEELS",
    url: "https://PROSTEELS.in/about",
    description:
      "PROSTEELS is a premier building material distributor in Kerala specializing in certified TMT steel rebars, roofing sheets, GI/GP pipes, and MS steel profiles.",
    mainEntity: {
      "@type": "Organization",
      name: "PROSTEELS",
      url: "https://PROSTEELS.in",
      logo: "https://PROSTEELS.in/images/Logo.webp",
    },
  };

  return (
    <main>
      <JsonLd data={aboutSchema} />
      <AboutHero />
      <AboutStory />
      <AboutMissionVision />
      <ProductPortfolio />
      <HowWeServe />
      <Quality />
      <AboutCTA />
    </main>
  );
}
