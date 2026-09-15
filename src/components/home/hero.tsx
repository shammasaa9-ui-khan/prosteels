"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlide } from "@/types/database";

interface HeroProps {
  slides: HeroSlide[];
}

export default function Hero({ slides }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fallback hero slide
  const displaySlides =
    slides.length > 0
      ? slides
      : [
          {
            id: "fallback-1",
            title: "PREMIUM STRUCTURAL STEEL",
            subtitle: "Engineered for Extreme Durability",
            description:
              "Providing high-grade reinforcement bars, structural beams, and customized steel solutions for commercial infrastructure worldwide.",
            image_url:
              "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200",
            button_text: "Browse Products",
            button_link: "#products",
            display_order: 0,
            is_active: true,
            created_at: "",
            updated_at: "",
          },
        ];

  // Auto slide
  useEffect(() => {
    const totalSlides = displaySlides.length;

    if (totalSlides <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);

    return () => clearInterval(interval);
  }, [displaySlides.length]);

  return (
    <section
      className="
        relative
        w-full
        h-[100dvh]
        min-h-[100dvh]
        overflow-hidden
        bg-black
      "
    >
      {/* ================= SLIDES ================= */}
      {displaySlides.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <div
            key={slide.id}
            className={`
              absolute
              inset-0
              w-full
              h-full
              flex
              items-center
              transition-opacity
              duration-700
              ${
                isActive
                  ? "opacity-100 z-10"
                  : "pointer-events-none opacity-0 z-0"
              }
            `}
          >
            {/* RESPONSIVE MAIN IMAGE - FULL SCREEN COVER */}
            {slide.mobile_image_url ? (
              <>
                {/* Mobile View Image (< 640px) */}
                <img
                  src={slide.mobile_image_url}
                  alt={slide.title || "Hero Banner Mobile"}
                  className="block sm:hidden absolute inset-0 w-full h-full object-contain object-center pointer-events-none"
                />
                {/* Desktop View Image (>= 640px) */}
                <img
                  src={
                    slide.image_url ||
                    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200"
                  }
                  alt={slide.title || "Hero Banner Desktop"}
                  className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
              </>
            ) : (
              <img
                src={
                  slide.image_url ||
                  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200"
                }
                alt={slide.title || "Hero Banner"}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />
            )}

            {/* DARK GRADIENT OVERLAY FOR TEXT CONTRAST */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/40 sm:bg-gradient-to-r sm:from-black/90 sm:via-black/55 sm:to-black/30" />

            {/* ================= CONTENT CONTAINER ================= */}
            <div
              className="
                relative
                z-10
                mx-auto
                w-full
                max-w-7xl
                px-5
                sm:px-10
                md:px-16
                h-full
                flex
                flex-col
                justify-center
                items-start
                pt-24
                pb-20
                sm:pt-32
                sm:pb-24
              "
            >
              {/* Subtitle Badge */}
              {slide.subtitle && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 font-extrabold tracking-[0.2em] uppercase text-[10px] sm:text-xs mb-3 sm:mb-5 backdrop-blur-md shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  {slide.subtitle}
                </div>
              )}

              {/* Title */}
              <h1
                className="
                  max-w-4xl
                  text-3xl
                  xs:text-4xl
                  sm:text-6xl
                  lg:text-7xl
                  font-extrabold
                  leading-[1.12]
                  tracking-tight
                  text-white
                  drop-shadow-2xl
                "
              >
                {slide.title}
              </h1>

              {/* Description */}
              {slide.description && (
                <p
                  className="
                    mt-3
                    sm:mt-6
                    max-w-2xl
                    text-xs
                    sm:text-base
                    md:text-lg
                    leading-relaxed
                    text-zinc-300
                    drop-shadow-md
                  "
                >
                  {slide.description}
                </p>
              )}

              {/* Button */}
              {slide.button_text && (
                <div className="pt-5 sm:pt-8">
                  <Link
                    href={slide.button_link || "#products"}
                    className="
                      group/btn
                      inline-flex
                      items-center
                      gap-3
                      rounded-xl
                      bg-gradient-to-r
                      from-red-600
                      to-red-700
                      px-6
                      py-3.5
                      sm:px-8
                      sm:py-4
                      text-xs
                      sm:text-sm
                      font-bold
                      tracking-wider
                      uppercase
                      text-white
                      shadow-xl
                      shadow-red-600/25
                      transition-all
                      duration-300
                      hover:from-red-500
                      hover:to-red-600
                      hover:shadow-red-600/40
                      hover:-translate-y-0.5
                      active:translate-y-0
                    "
                  >
                    <span>{slide.button_text}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* ================= SLIDER DOTS ================= */}
      {displaySlides.length > 1 && (
        <div
          className="
            absolute
            bottom-6
            sm:bottom-10
            left-1/2
            z-20
            flex
            -translate-x-1/2
            items-center
            gap-2.5
            px-4
            py-2
            rounded-full
            bg-black/40
            backdrop-blur-md
            border
            border-white/10
          "
        >
          {displaySlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`
                h-1.5
                rounded-full
                transition-all
                duration-300
                ${
                  index === currentSlide
                    ? "w-8 bg-red-600"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }
              `}
            />
          ))}
        </div>
      )}
    </section>
  );
}