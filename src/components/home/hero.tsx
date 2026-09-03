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
        h-screen
        overflow-hidden
        bg-transparent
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

              bg-cover
              bg-center
              bg-no-repeat

              transition-opacity
              duration-700

              ${
                isActive
                  ? "opacity-100 z-10"
                  : "pointer-events-none opacity-0 z-0"
              }
            `}
            style={{
              backgroundImage: `
                linear-gradient(
                  90deg,
                  rgba(10, 27, 32, 0.85),
                  rgba(10, 27, 32, 0.45),
                  rgba(10, 27, 32, 0.12)
                ),
                url("${slide.image_url}")
              `,
            }}
          >
            {/* ================= CONTENT ================= */}
            <div
              className="
                mx-auto
                w-full
                max-w-7xl

                px-6
                md:px-16

                pt-24
                md:pt-20
              "
            >
              {/* Subtitle */}
              {slide.subtitle && (
                <p
                  className="
                    mb-4
                    text-xs
                    font-bold
                    tracking-[0.22em]
                    uppercase
                    text-red-200
                  "
                >
                  {slide.subtitle}
                </p>
              )}

              {/* Title */}
              <h1
                className="
                  max-w-4xl

                  text-5xl
                  md:text-7xl

                  font-extrabold
                  leading-[1.06]
                  tracking-tight

                  text-white
                "
              >
                {slide.title}
              </h1>

              {/* Description */}
              {slide.description && (
                <p
                  className="
                    mt-6
                    max-w-xl

                    text-base
                    md:text-lg

                    leading-7
                    text-slate-200
                  "
                >
                  {slide.description}
                </p>
              )}

              {/* Button */}
              {slide.button_text && (
                <div className="pt-6">
                  <Link
                    href={slide.button_link || "#products"}
                    className="
                      group/btn

                      inline-flex
                      items-center
                      gap-3

                      rounded-xl

                      bg-red-600
                      px-8
                      py-4

                      text-sm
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
                        h-4
                        w-4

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