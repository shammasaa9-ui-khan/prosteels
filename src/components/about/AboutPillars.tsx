"use client";

import { useRef } from "react";
import { aboutData } from "@/Data/mainabout";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";

const pillarIcons = [BadgeCheck, ShieldCheck, TrendingUp, Users];

export default function AboutPillars() {
  const data = aboutData.pillars;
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
    <section className="relative overflow-hidden bg-[#080808] py-[82.5px] text-white md:py-[115.5px]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[455px] w-[450px] rounded-full bg-red-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">

        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-2xl"
        >

          {/* Eyebrow */}
          <div className="flex items-center gap-3">

            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
              className="h-[2px] bg-red-600"
            />

            <span className="text-xs font-bold tracking-[0.3em] text-red-500">
              {data.eyebrow}
            </span>

          </div>

          {/* Main Title */}
          <h2 className="mt-6 text-4xl font-black tracking-tight md:text-6xl">
            {data.title}
          </h2>

          {/* Main Description */}
          <p className="mt-5 leading-7 text-zinc-500">
            {data.description}
          </p>

        </motion.div>

        {/* ================= PILLARS GRID ================= */}
        <div ref={sliderRef} className="mt-14 flex w-full gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4 lg:gap-7 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

          {data.items.map((item, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];

            return (
              <motion.div
                key={item.id}

                /* Card Entrance Animation */
                initial={{
                  opacity: 0,
                  y: 45,
                  scale: 0.96,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}

                viewport={{
                  once: true,
                  amount: 0.2,
                }}

                transition={{
                  delay: index * 0.12,
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}

                /* Hover Lift */
                whileHover={{
                  y: -8,
                }}

                className="
                  group
                  relative
                  flex
                  min-h-[320px]
                  w-full
                  shrink-0
                  snap-center
                  flex-col
                  justify-between
                  overflow-hidden
                  border
                  border-white/10
                  bg-[#080808]
                  p-7
                  text-white
                  transition-all
                  duration-500
                  hover:border-red-600/50
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
                  sm:w-auto
                  md:p-8
                "
              >

                {/* ================= CARD BACKGROUND ================= */}

                <motion.div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-cover
                    bg-center
                    bg-no-repeat
                  "
                  style={{
                    backgroundImage:
                      "url('/images/homecard.webp')",
                  }}

                  initial={{
                    scale: 1,
                  }}

                  whileHover={{
                    scale: 1.06,
                  }}

                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/65 transition-all duration-500 group-hover:bg-black/50" />

                {/* Red Glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(237,28,36,0.25),transparent_55%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                {/* ================= CARD CONTENT ================= */}

                <div className="relative z-10 flex h-full flex-col justify-between">

                  {/* Top: Number + Icon */}
                  <div className="flex items-start justify-between">

                    <span
                      className="
                        text-xs
                        font-black
                        tracking-[0.2em]
                        text-white/50
                        transition-colors
                        duration-300
                        group-hover:text-red-500
                      "
                    >
                      {item.id}
                    </span>

                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        border
                        border-red-600/40
                        bg-black/40
                        text-red-500
                        backdrop-blur-sm
                        transition-all
                        duration-500
                        group-hover:border-red-600
                        group-hover:bg-red-600/20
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

                  {/* Middle: Title & Description */}
                  <div className="mt-10">

                    <h3
                      className="
                        text-2xl
                        font-black
                        leading-tight
                        text-white
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-4
                        text-[13px]
                        font-normal
                        leading-6
                        text-white/65
                      "
                    >
                      {item.description}
                    </p>

                  </div>

                  {/* Bottom: Centered Arrow Mark (Click to slide to next card - Mobile Only) */}
                  <div className="mt-8 flex items-center justify-center sm:hidden">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToNext(index);
                      }}
                      aria-label="Next slide"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:scale-110 shadow-md"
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