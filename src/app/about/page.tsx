import AboutCTA from "@/components/about/AboutCTA";
import AboutExpertise from "@/components/about/ProductPortfolio";
import AboutHero from "@/components/about/AboutHero.tsx";
import HowWeServe from "@/components/about/AboutHowWeWork";
import AboutHowWeWork from "@/components/about/AboutHowWeWork";
import AboutIndustries from "@/components/about/AboutIndustries";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutPillars from "@/components/about/AboutPillars";
import Quality from "@/components/about/AboutQuality";
import AboutQuality from "@/components/about/AboutQuality";
import AboutStory from "@/components/about/AboutStory";
import AboutStrength from "@/components/about/AboutStrength";
import ProductPortfolio from "@/components/about/ProductPortfolio";


export default function AboutPage() {
  return (
    <main>
      {/* About Hero */}
      <AboutHero />

      {/* Our Story */}
      <AboutStory />

      {/* Core Principles */}
      {/* <AboutPillars /> */}

      {/* Product Expertise */}
      <AboutMissionVision />
      <ProductPortfolio />
      {/* <AboutStrength /> */}
      <HowWeServe />
      <AboutIndustries />
      <Quality/>

      {/* Mission & Vision */}

      <AboutCTA />
    </main>
  );
}