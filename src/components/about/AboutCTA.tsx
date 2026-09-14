"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { aboutData } from "@/Data/mainabout";

export default function AboutCTA() {
  const data = aboutData.cta;

  return (
    <section className="relative overflow-hidden bg-white px-5 py-5 md:px-8 md:py-5">
      {/* ================= CTA BACKGROUND IMAGE ================= */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/product/CTA.webp')",
        }}
      />

      {/* Dark overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 bg-black/45" />

      {/* ================= CTA CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden px-6 py-14 text-center md:px-14 md:py-20"
        >
          {/* ================= CORNER LINES ================= */}

          {/* Top Left */}
          <div className="absolute left-0 top-0 h-20 w-20 border-l border-t border-red-600" />

          {/* Bottom Right */}
          <div className="absolute bottom-0 right-0 h-20 w-20 border-b border-r border-red-600" />

          {/* ================= CONTENT ================= */}
          <div className="relative">
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 bg-black" />

              <span className="text-xs font-bold tracking-[0.3em] text-black">
                {data.eyebrow}
              </span>

              <span className="h-[2px] w-10 bg-black" />
            </div>

            {/* Title */}
            <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-white/80">
              {data.description}
            </p>

            {/* Button */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center bg-red-600 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-[0_0_30px_rgba(220,38,38,0.25)]"
              >
                {data.secondaryButton}

                <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}