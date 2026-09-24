"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { HeroSlide, ContactSettings } from "@/types/database";
import Hero from "@/components/home/hero";

import AboutProsteels from "@/components/home/about";
import Stats from "@/components/home/Stats";
import HowItWorks from "@/components/home/HowWeServe";
import Testimonials from "@/components/home/testimonial";
import FAQ from "@/components/home/faq";
import ProductsSections from "@/components/home/product";
import AboutPillars from "@/components/about/AboutPillars";
import WhyChooseUs from "@/components/home/why-we-chose";
import HowWeServe from "@/components/home/HowWeServe";
import CompanyStats from "@/components/home/CompanyStats";
import BrandSection from "@/components/home/BrandSection";
import HomeInquiryForm from "@/components/home/HomeInquiryForm";

export default function Home() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [, setContact] = useState<ContactSettings | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    async function fetchData() {
      try {
        const [
          { data: slidesData },
          { data: contactData },
        ] = await Promise.all([
          supabase
            .from("hero_slides")
            .select("*")
            .eq("is_active", true)
            .order("display_order", { ascending: true }),
          supabase
            .from("contact_settings")
            .select("*")
            .limit(1)
            .maybeSingle(),
        ]);
        if (slidesData && slidesData.length > 0) {
          setSlides(slidesData);
        }
        setContact(contactData);
      } catch (error) {
        console.error("Error loading frontend data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col selection:bg-amber-500 selection:text-black">
     
    <Hero slides={slides} isLoading={isLoading} />

<AboutProsteels />

<Stats />

<ProductsSections />

<BrandSection/>

<HowWeServe />

<AboutPillars />

<WhyChooseUs />

<Testimonials />

<FAQ />

<CompanyStats/>

<HomeInquiryForm />
    </div>
  );
}