"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,28,36,0.18)_0%,transparent_70%)] pointer-events-none animate-pulse" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

                {/* Centered Logo & Branding Text */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex flex-col items-center justify-center p-6 text-center space-y-4"
                >
                  {/* 3D Metallic Logo with pulse glow */}
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative aspect-square w-48 sm:w-60 md:w-72 flex items-center justify-center"
                  >
                    <img
                      src="/images/Logo.webp"
                      alt="Prosteels"
                      className="w-full h-full object-contain drop-shadow-[0_15px_40px_rgba(237,28,36,0.4)]"
                    />
                  </motion.div>

                  {/* Animated Red P R O S T E E L S Text */}
                  <motion.h2
                    initial={{ opacity: 0, letterSpacing: "0.2em" }}
                    animate={isActive ? { opacity: 1, letterSpacing: "0.55em" } : { opacity: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#ed1c24] drop-shadow-[0_4px_12px_rgba(237,28,36,0.5)]"
                  >
                    P R O S T E E L S
                  </motion.h2>

                  {/* Animated Cyan Subtitle Line */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-[0.35em] sm:tracking-[0.45em] text-cyan-400/90"
                  >
                    T U B E S &nbsp;&amp;&nbsp; S T E E L
                  </motion.p>

                  {/* Animated Glowing Accent Line */}
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={isActive ? { width: "120px", opacity: 1 } : { width: 0, opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="h-1 rounded-full bg-gradient-to-r from-red-600 via-amber-400 to-cyan-400 shadow-[0_0_12px_rgba(237,28,36,0.8)]"
                  />

                  {/* Animated Paragraph */}
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="pt-2 max-w-md sm:max-w-lg text-sm sm:text-base text-zinc-300 font-normal leading-relaxed text-center"
                  >
                    {slide.description || slide.subtitle || "High-grade structural steel and customized solutions for commercial infrastructure."}
                  </motion.p>
                </motion.div>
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
                        className="block sm:hidden absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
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
                      className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                    />
                  )
                )}

                {/* Dark Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent pointer-events-none" />

                {/* ================= CONTENT CONTAINER ================= */}
                <div
                  className="
                    relative
                    z-10
                    mx-auto
                    w-full
                    max-w-[96%]
                    2xl:max-w-7xl
                    px-4
                    sm:px-8
                    md:px-12
                    lg:px-16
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
                  {/* ANIMATED FEATURE BADGE */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-red-500/30 bg-red-950/40 px-4 py-1.5 backdrop-blur-md text-xs sm:text-sm font-bold uppercase tracking-widest text-red-400 shadow-[0_0_15px_rgba(237,28,36,0.3)]"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    Prosteels Industry Grade
                  </motion.div>

                  {/* ANIMATED TITLE */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                    transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {slide.title && (() => {
                      const titleUpper = slide.title.toUpperCase();
                      const parts = titleUpper.split(/(\.|\n)/);
                      if (parts.length > 2) {
                        const firstPart = parts.slice(0, 2).join("");
                        const secondPart = parts.slice(2).join("");
                        return (
                          <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight uppercase">
                            <span className="text-[#ed1c24] block drop-shadow-[0_4px_20px_rgba(237,28,36,0.4)]">{firstPart}</span>
                            <span className="text-white block mt-1 drop-shadow-md">{secondPart}</span>
                          </h1>
                        );
                      }

                      const words = titleUpper.trim().split(" ");
                      if (words.length > 1) {
                        const mainWords = words.slice(0, -1).join(" ");
                        const lastWord = words[words.length - 1];
                        return (
                          <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight uppercase">
                            <span className="text-[#ed1c24] block drop-shadow-[0_4px_20px_rgba(237,28,36,0.4)]">{mainWords}</span>
                            <span className="text-white block mt-1 drop-shadow-md">{lastWord}</span>
                          </h1>
                        );
                      }

                      return (
                        <h1 className="max-w-4xl text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.08] tracking-tight text-[#ed1c24] uppercase drop-shadow-[0_4px_20px_rgba(237,28,36,0.4)]">
                          {titleUpper}
                        </h1>
                      );
                    })()}
                  </motion.div>

                  {/* ANIMATED GLOWING GRAPHIC LINE */}
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={isActive ? { width: "160px", opacity: 1 } : { width: 0, opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="mt-4 h-1.5 rounded-full bg-gradient-to-r from-[#ed1c24] via-red-500 to-amber-400 shadow-[0_0_18px_rgba(237,28,36,0.8)]"
                  />

                  {/* ANIMATED PARAGRAPH TEXT */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.55 }}
                    className="mt-5 max-w-md sm:max-w-xl text-base sm:text-lg lg:text-xl text-zinc-200 font-medium leading-relaxed drop-shadow-md"
                  >
                    {slide.subtitle || slide.description || "High-grade structural steel and customized solutions for commercial infrastructure."}
                  </motion.p>
                </div>
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}