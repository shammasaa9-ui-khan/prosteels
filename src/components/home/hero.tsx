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

export default function Hero({ slides }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const displaySlides = slides.length > 0 ? slides : DEFAULT_SLIDES;

  // Auto slide
  useEffect(() => {
    const totalSlides = displaySlides.length;

    if (totalSlides <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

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
            {slide.id === "default-1" ? (
              /* DEFAULT BRAND RELOAD BACKGROUND */
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#060606] overflow-hidden">
                {/* Dark Mesh/Grid & Ambient Red Glow Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,28,36,0.14)_0%,transparent_70%)] pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
                
                {/* Centered Logo & Branding Text */}
                <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  {/* 3D Metallic Logo */}
                  <div className="relative aspect-square w-48 sm:w-60 md:w-72 flex items-center justify-center">
                    <img
                      src="/images/Logo.webp"
                      alt="Prosteels"
                      className="w-full h-full object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.9)]"
                    />
                  </div>

                  {/* Red P R O S T E E L S Text */}
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-[0.45em] sm:tracking-[0.6em] text-[#ed1c24] drop-shadow-[0_4px_16px_rgba(237,28,36,0.5)]">
                    P R O S T E E L S
                  </h2>

                  {/* Cyan T U B E S  &  S T E E L Text */}
                  <p className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-[0.35em] sm:tracking-[0.45em] text-cyan-400/90 drop-shadow-[0_2px_10px_rgba(34,211,238,0.4)]">
                    T U B E S &nbsp;&amp;&nbsp; S T E E L
                  </p>

                  {/* Simple Paragraph */}
                  <p className="pt-2 max-w-xl text-sm sm:text-base md:text-lg text-zinc-300 font-normal leading-relaxed text-center drop-shadow">
                    {slide.description || slide.subtitle || "Providing high-grade structural steel, tubes, pipes, and customized steel solutions for commercial infrastructure."}
                  </p>
                </div>
              </div>
            ) : (
              <>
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
                  {/* Title */}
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

                  {/* Simple Paragraph */}
                  <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-zinc-200 font-normal leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    {slide.subtitle || slide.description || "Providing high-grade reinforcement bars, structural beams, and customized steel solutions for commercial infrastructure."}
                  </p>
                </div>
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}