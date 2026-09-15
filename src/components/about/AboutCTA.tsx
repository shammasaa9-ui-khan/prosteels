"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { aboutData } from "@/Data/mainabout";

export default function AboutCTA() {
  const data = aboutData.cta;

  return (
    <section className="relative overflow-hidden bg-[#e8dfd1] px-5 py-12 md:px-8 md:py-16">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(237,28,36,0.05),transparent_60%)]" />

      {/* ================= CTA CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-white border border-[#ded5c6] rounded-2xl px-6 py-14 text-center md:px-14 md:py-20 shadow-md"
        >
          {/* ================= CORNER LINES ================= */}

          {/* Top Left */}
          <div className="absolute left-0 top-0 h-16 w-16 border-l-2 border-t-2 border-red-600 rounded-tl-2xl" />

          {/* Bottom Right */}
          <div className="absolute bottom-0 right-0 h-16 w-16 border-b-2 border-r-2 border-red-600 rounded-br-2xl" />

          {/* ================= CONTENT ================= */}
          <div className="relative">
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 bg-red-600" />

              <span className="text-xs font-bold tracking-[0.3em] text-red-600 uppercase">
                {data.eyebrow}
              </span>

              <span className="h-[2px] w-10 bg-red-600" />
            </div>

            {/* Title */}
            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
              {data.title}
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-700 text-sm md:text-base">
              {data.description}
            </p>

            {/* Button */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center bg-red-600 px-8 py-4 text-sm font-bold text-white rounded-xl shadow-lg shadow-red-600/20 transition-all duration-300 hover:bg-red-700 hover:shadow-red-600/30"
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