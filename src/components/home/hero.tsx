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
        min-h-[440px]
        h-[75vh]
        sm:h-screen
        sm:min-h-[650px]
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
              items-end
              sm:items-center
              transition-opacity
              duration-700
              ${
                isActive
                  ? "opacity-100 z-10"
                  : "pointer-events-none opacity-0 z-0"
              }
            `}
          >
            {/* AMBIENT BLURRED FILL ON MOBILE */}
            <img
              src={slide.image_url || "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200"}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-center blur-2xl opacity-40 scale-110 sm:hidden pointer-events-none"
            />

            {/* MAIN IMAGE */}
            <img
              src={slide.image_url || "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200"}
              alt={slide.title || "Hero Banner"}
              className="absolute inset-0 w-full h-full object-contain sm:object-cover object-center"
            />

            {/* DARK GRADIENT OVERLAY FOR TEXT CONTRAST */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/30 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/45 sm:to-black/20" />

            {/* ================= CONTENT ================= */}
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
                pt-20
                pb-14
                sm:pt-32
                sm:pb-20
                flex
                flex-col
                justify-end
                sm:justify-center
              "
            >
              {/* Subtitle / Eyebrow */}
              {slide.subtitle && (
                <p
                  className="
                    mb-1.5
                    sm:mb-4
                    text-[10px]
                    sm:text-xs
                    font-extrabold
                    tracking-[0.22em]
                    uppercase
                    text-red-400
                    drop-shadow-md
                  "
                >
                  {slide.subtitle}
                </p>
              )}

              {/* Title */}
              <h1
                className="
                  max-w-4xl
                  text-2xl
                  xs:text-3xl
                  sm:text-5xl
                  md:text-7xl
                  font-extrabold
                  leading-tight
                  tracking-tight
                  text-white
                  drop-shadow-lg
                "
              >
                {slide.title}
              </h1>

              {/* Description */}
              {slide.description && (
                <p
                  className="
                    mt-2
                    sm:mt-6
                    max-w-xl
                    text-xs
                    sm:text-base
                    md:text-lg
                    leading-relaxed
                    text-slate-200
                    line-clamp-2
                    sm:line-clamp-none
                    drop-shadow-md
                  "
                >
                  {slide.description}
                </p>
              )}

              {/* Button */}
              {slide.button_text && (
                <div className="pt-4 sm:pt-6">
                  <Link
                    href={slide.button_link || "#products"}
                    className="
                      group/btn
                      inline-flex
                      items-center
                      gap-2
                      sm:gap-3
                      rounded-xl
                      bg-red-600
                      px-5
                      py-3
                      sm:px-8
                      sm:py-4
                      text-xs
                      sm:text-sm
                      font-bold
                      tracking-wider
                      uppercase
                      text-white
                      shadow-lg
                      shadow-red-600/20
                      transition-all
                      duration-300
                      hover:bg-red-700
                    "
                  >
                    {slide.button_text}

                    <ArrowRight
                      className="
                        h-3.5
                        w-3.5
                        sm:h-4
                        sm:w-4
                        transition-transform
                        duration-300
                        group-hover/btn:translate-x-1
                      "
                    />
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
            bottom-8
            left-1/2
            z-20

            flex
            -translate-x-1/2
            gap-2
          "
        >
          {displaySlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`
                h-1
                transition-all
                duration-300

                ${
                  index === currentSlide
                    ? "w-10 bg-red-600"
                    : "w-6 bg-white/60 hover:bg-white"
                }
              `}
            />
          ))}
        </div>
      )}
    </section>
  );
}