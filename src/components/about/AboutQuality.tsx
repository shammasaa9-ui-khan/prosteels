"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { qualityData } from "@/Data/About/quality.data";

export default function Quality() {
  const data = qualityData;
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToNext = (index: number) => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cards = container.children;
      const nextIndex = (index + 1) % cards.length;
      const nextCard = cards[nextIndex] as HTMLElement;
      if (nextCard) {
        nextCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start",
        });
      }
    }
  };

  return (
    <section id="quality" className="relative overflow-hidden bg-white px-6 py-20 text-slate-900 md:px-12 md:py-28 lg:px-20 scroll-mt-24">
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_15%_20%,rgba(237,28,36,0.06),transparent_35%)]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* =========================================
            HEADER
        ========================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 max-w-4xl md:mb-16"
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[2px] w-12 bg-[#ed1c24]" />

            <span className="text-xs font-bold tracking-[0.35em] text-[#ed1c24]">
              {data.eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h2
            className="
              text-4xl
              font-black
              leading-[1]
              tracking-[-0.03em]
              text-slate-900
              md:text-5xl
              lg:text-6xl
            "
          >
            {data.title}
            <br />

            <span className="text-[#ed1c24]">
              {data.highlight}
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mt-6
              max-w-3xl
              text-sm
              leading-7
              text-slate-600
              md:text-base
            "
          >
            {data.description}
          </p>
        </motion.div>

        {/* =========================================
            QUALITY CARDS
        ========================================= */}
        <div ref={sliderRef} className="flex w-full gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {data.points.map((point, index) => {
            const Icon = point.icon;

            return (
              <motion.div
                key={point.id}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  group
                  relative
                  min-h-[300px]
                  w-full
                  shrink-0
                  snap-center
                  overflow-hidden
                  border
                  border-white/10
                  p-7
                  transition-all
                  duration-500
                  hover:border-[#ed1c24]/50
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
                  md:w-auto
                  md:p-8
                "
                style={{
                  backgroundImage: "url('/images/homecard.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* =================================
                    DARK OVERLAY
                ================================= */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-black/65
                    transition-all
                    duration-500
                    group-hover:bg-black/50
                  "
                />

                {/* =================================
                    RED GLOW
                ================================= */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_0%_100%,rgba(237,28,36,0.25),transparent_55%)]
                    opacity-60
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* =================================
                    TOP
                ================================= */}
                <div className="relative z-10 flex items-start justify-between">

                  {/* Number */}
                  <span
                    className="
                      text-xs
                      font-bold
                      tracking-[0.25em]
                      text-white/40
                      transition-colors
                      duration-300
                      group-hover:text-[#ed1c24]
                    "
                  >
                    {point.id}
                  </span>

                  {/* Icon */}
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      border
                      border-[#ed1c24]/30
                      bg-black/40
                      text-[#ed1c24]
                      backdrop-blur-sm
                      transition-all
                      duration-500
                      group-hover:border-[#ed1c24]
                      group-hover:bg-[#ed1c24]/20
                    "
                  >
                    <Icon
                      className="
                        h-6
                        w-6
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* =================================
                    CONTENT
                ================================= */}
                <div className="relative z-10 mt-16">

                  <h3
                    className="
                      text-xl
                      font-bold
                      leading-tight
                      text-white
                      md:text-2xl
                    "
                  >
                    {point.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-sm
                      leading-6
                      text-white/60
                    "
                  >
                    {point.description}
                  </p>

                  {/* Bottom Center Arrow Icon (matching sketch & click to slide - Mobile Only) */}
                  <div className="mt-8 flex items-center justify-center md:hidden">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToNext(index);
                      }}
                      aria-label="Next slide"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white group-hover:border-[#ed1c24] group-hover:bg-[#ed1c24] group-hover:text-white group-hover:scale-110 shadow-md"
                    >
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}