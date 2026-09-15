import AboutCTA from "@/components/about/AboutCTA";
import AboutHero from "@/components/about/AboutHero.tsx";
import HowWeServe from "@/components/about/AboutHowWeWork";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import Quality from "@/components/about/AboutQuality";
import AboutStory from "@/components/about/AboutStory";
import ProductPortfolio from "@/components/about/ProductPortfolio";


export default function AboutPage() {
  return (
    <main>
      {/* About Hero */}
      <AboutHero />

      {/* Our Story */}
      <AboutStory />

      {/* Product Expertise */}
      <AboutMissionVision />
      <ProductPortfolio />
      <HowWeServe />
      <Quality/>

      <AboutCTA />
    </main>
  );
}