"use client";

import React, { useEffect, useState } from "react";
import { HeroSlide } from "@/types/database";

interface HeroProps {
  slides: HeroSlide[];
  isLoading?: boolean;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "default-1",
    title: "PREMIUM STRUCTURAL STEEL",
    subtitle: "Engineered for Extreme Durability",
    description:
      "Providing high-grade reinforcement bars, structural beams, and customized steel solutions for commercial infrastructure worldwide.",
    image_url: "/images/CTA.webp",
    button_text: "Browse Products",
    button_link: "#products",
    display_order: 0,
    is_active: true,
    created_at: "",
    updated_at: "",
  },
];

export default function Hero({ slides, isLoading }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const isShowLoadingScreen = Boolean(
    isLoading || (slides.length === 0 && isLoading !== false)
  );

  const displaySlides = slides.length > 0 ? slides : DEFAULT_SLIDES;

  // Auto slide - Hook called unconditionally
  useEffect(() => {
    if (isShowLoadingScreen) return;

    const totalSlides = displaySlides.length;

    if (totalSlides <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(interval);
  }, [displaySlides.length, isShowLoadingScreen]);

  // Conditional loading view after all hooks
  if (isShowLoadingScreen) {
    return (
      <section className="relative w-full h-[100dvh] min-h-[100dvh] overflow-hidden bg-[#080808] flex items-center justify-center">
        <div className="relative flex items-center justify-center p-6">
          <img
            src="/images/Logo.webp"
            alt="Prosteels"
            className="h-36 w-auto sm:h-44 md:h-52 lg:h-60 object-contain animate-pulse drop-shadow-[0_10px_35px_rgba(229,36,39,0.2)]"
          />
        </div>
      </section>
    );
  }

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
              ease-in-out
              will-change-transform
              transform-gpu
              ${
                isActive
                  ? "opacity-100 scale-100 z-10"
                  : "pointer-events-none opacity-0 scale-105 z-0"
              }
            `}
          >
            {/* RESPONSIVE MAIN IMAGE */}
            {slide.mobile_image_url ? (
              <>
                {/* Mobile View Image (< 640px) */}
                {slide.mobile_image_url && (
                  <img
                    src={slide.mobile_image_url}
                    alt={slide.title || "Hero Banner Mobile"}
                    className="block sm:hidden absolute inset-0 w-full h-full object-cover object-right pointer-events-none"
                  />
                )}
                {/* Desktop View Image (>= 640px) */}
                {slide.image_url && (
                  <img
                    src={slide.image_url}
                    alt={slide.title || "Hero Banner Desktop"}
                    className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  />
                )}
              </>
            ) : (
              slide.image_url && (
                <img
                  src={slide.image_url}
                  alt={slide.title || "Hero Banner"}
                  className="absolute inset-0 w-full h-full object-cover object-right sm:object-center pointer-events-none"
                />
              )
            )}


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
                pt-16
                pb-14
                sm:pt-32
                sm:pb-24
              "
            >
              {/* Title - Matching Image 1 (White top line, Red bottom line with drop-shadow) */}
              {slide.title && (() => {
                const parts = slide.title.split(/(\.|\n)/);
                if (parts.length > 2) {
                  const firstPart = parts.slice(0, 2).join("");
                  const secondPart = parts.slice(2).join("");
                  return (
                    <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
                      <span className="text-white block">{firstPart}</span>
                      <span className="text-[#ed1c24] block mt-1">{secondPart}</span>
                    </h1>
                  );
                }

                const words = slide.title.trim().split(" ");
                if (words.length > 1) {
                  const mainWords = words.slice(0, -1).join(" ");
                  const lastWord = words[words.length - 1];
                  return (
                    <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
                      <span className="text-white block">{mainWords}</span>
                      <span className="text-[#ed1c24] block mt-1">{lastWord}</span>
                    </h1>
                  );
                }

                return (
                  <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
                    {slide.title}
                  </h1>
                );
              })()}
            </div>
          </div>
        );
      })}
    </section>
  );
}