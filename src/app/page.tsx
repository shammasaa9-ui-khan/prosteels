"use client";
import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { HeroSlide, ContactSettings } from "@/types/database";
import Hero from "@/components/home/hero";


import Footer from "@/components/home/footer";
import AboutProsteels from "@/components/home/about";
import Stats from "@/components/home/Stats";
import HowItWorks from "@/components/home/how_it_work";
import Testimonials from "@/components/home/testimonial";
import FAQ from "@/components/home/faq";
import ProductsSections from "@/components/home/product";

export default function Home() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [, setContact] = useState<ContactSettings | null>(null);
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(true);
  
  const supabase = createClient();

  useEffect(() => {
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
        setSlides(slidesData || []);
        setContact(contactData);
      } catch (error) {
        console.error("Error loading frontend data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [supabase]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col selection:bg-amber-500 selection:text-black">
      
      <Hero slides={slides} />
      <AboutProsteels/>
      <Stats/>
      <ProductsSections/>
      <HowItWorks/>
      <Testimonials/>
      <FAQ/>
      <Footer />
      
    </div>
  );
}