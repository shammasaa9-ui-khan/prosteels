/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { brandData } from "@/Data/brandData";

export default function BrandSection() {
  const { eyebrow, brands } = brandData;

  // Duplicate for seamless marquee
  const marqueeBrands = [...brands, ...brands];

  return (
    <section className="w-full overflow-hidden bg-[#f7f5ef] py-6 md:py-7">
      {/* Heading */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center justify-center gap-3"
        >
          <span className="hidden h-px w-12 bg-[#c9bda8] sm:block" />

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c47a35]" />

            <span className="text-[9px] font-bold tracking-[0.25em] text-[#5d554b] md:text-[10px]">
              {eyebrow}
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-[#c47a35]" />
          </div>

          <span className="hidden h-px w-12 bg-[#c9bda8] sm:block" />
        </motion.div>
      </div>

      {/* Logo Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Left Fade */}
        <div
          className="
            pointer-events-none
            absolute
            left-0
            top-0
            z-20
            h-full
            w-10
            bg-gradient-to-r
            from-[#f7f5ef]
            to-transparent
            md:w-16
          "
        />

        {/* Right Fade */}
        <div
          className="
            pointer-events-none
            absolute
            right-0
            top-0
            z-20
            h-full
            w-10
            bg-gradient-to-l
            from-[#f7f5ef]
            to-transparent
            md:w-16
          "
        />

        {/* Moving Row */}
        <motion.div
          className="flex w-max items-center gap-3 md:gap-4"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
        >
          {marqueeBrands.map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className="
                flex
                h-[90px]
                w-[180px]
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-[#ded7ca]
                bg-[#fffdf8]
                px-4
                py-3
                shadow-[0_4px_14px_rgba(90,70,40,0.06)]
                sm:h-[110px]
                sm:w-[220px]
                md:h-[130px]
                md:w-[260px]
              "
            >
              <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                draggable={false}
                className="
                  max-h-[60px]
                  max-w-[150px]
                  object-contain
                  opacity-90
                  sm:max-h-[75px]
                  sm:max-w-[180px]
                  md:max-h-[90px]
                  md:max-w-[210px]
                "
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}