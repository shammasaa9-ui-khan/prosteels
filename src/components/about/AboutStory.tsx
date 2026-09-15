"use client";

import { prosteelsStoryData } from "@/Data/About/mainabout";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Award } from "lucide-react";

export default function AboutStory() {
  const data = prosteelsStoryData;

  return (
    <section className="relative overflow-hidden bg-[#f7f5f1] px-6 pt-[43px] pb-[40px] text-[#14252a] sm:px-8 md:px-10 lg:px-16 xl:px-20">
      <div className="mx-auto max-w-[1500px]">

        {/* =========================================
            TOP LABEL
        ========================================== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center gap-5"
        >
        </motion.div>

        {/* =========================================
            MAIN CONTENT
        ========================================== */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.35fr] lg:gap-16">

          {/* =====================================
              LEFT CONTENT
          ====================================== */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              {/* Since */}
              <span className="mb-4 text-[11px] font-bold tracking-[0.3em] text-[#c51f25]">
                {data.since}
              </span>

              {/* Main Heading */}
              <h2 className="max-w-[560px] whitespace-pre-line text-[46px] font-bold leading-[0.96] tracking-[-0.045em] text-[#14252a] sm:text-[52px] md:text-[58px] lg:text-[52px] xl:text-[60px]">
                {data.title}
              </h2>

              {/* Red Accent */}
              <div className="mt-6 h-[4px] w-[68px] bg-[#c51f25]" />

              {/* Subtitle */}
              <p className="mt-6 max-w-[500px] text-[13px] font-medium leading-[1.9] tracking-[0.11em] text-[#58718d] sm:text-[14px]">
                {data.subtitle}
              </p>
            </div>

            {/* Trust Highlights Card to fill vertical gap */}
            <div className="mt-8 rounded-2xl bg-white/90 p-5 border border-[#d7d4ce] shadow-xs space-y-3.5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c51f25]/10 text-[#c51f25]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#14252a]">Certified Quality Guarantee</h4>
                  <p className="text-xs text-[#58718d]">Tested & BIS Approved Steel & Materials</p>
                </div>
              </div>

              <div className="border-t border-[#e8e5df] pt-3.5 flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c51f25]/10 text-[#c51f25]">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#14252a]">Prompt Statewide Logistics</h4>
                  <p className="text-xs text-[#58718d]">Direct Supply Across All Kerala Districts</p>
                </div>
              </div>

              <div className="border-t border-[#e8e5df] pt-3.5 flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c51f25]/10 text-[#c51f25]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#14252a]">Top Authorised Brands</h4>
                  <p className="text-xs text-[#58718d]">Tata Tiscon, JSW, Hykon, Amba & More</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* =====================================
              RIGHT CONTENT
          ====================================== */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="pt-0"
          >
            {/* Main Intro */}
            <div className="border-l-2 border-[#c51f25] pl-5 md:pl-6">
              <p className="max-w-[900px] text-[18px] font-semibold leading-[1.6] tracking-[-0.02em] text-[#14252a] sm:text-[19px] md:text-[20px]">
                {data.intro}
              </p>
            </div>

            {/* Supporting Content */}
            <div className="mt-5 space-y-3">

              <p className="max-w-[900px] text-[14px] leading-[1.75] text-[#365a7d] sm:text-[15px]">
                {data.paragraph}
              </p>

              <p className="max-w-[900px] text-[14px] leading-[1.75] text-[#365a7d] sm:text-[15px]">
                {data.paragraph2}
              </p>

            </div>

            {/* =====================================
                PRODUCT CATEGORIES
            ====================================== */}
            <div className="mt-6 border-t border-[#d7d4ce]">

              {data.features.map((feature, index) => (
                <motion.div
                  key={feature.number}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="
                    grid
                    grid-cols-[40px_1fr]
                    gap-3
                    border-b
                    border-[#d7d4ce]
                    py-[14px]

                    sm:grid-cols-[50px_1fr]

                    md:grid-cols-[55px_230px_1fr]
                    md:items-center
                    md:gap-4
                  "
                >

                  {/* Number */}
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#c51f25] sm:text-[12px]">
                    {feature.number}
                  </span>

                  {/* Title */}
                  <h3 className="text-[15px] font-bold tracking-[-0.02em] text-[#14252a] sm:text-[16px] md:text-[17px]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="col-span-2 mt-1 text-[13px] leading-[1.6] text-[#58718d] md:col-span-1 md:mt-0">
                    {feature.description}
                  </p>

                </motion.div>
              ))}

            </div>
          </motion.div>
        </div>

        {/* =========================================
            BOTTOM CORPORATE LINE
        ========================================== */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: 0.15,
          }}
          className="mt-7 border-t border-[#d7d4ce] pt-4"
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">

            {/* Left */}
            <span className="text-[9px] font-medium tracking-[0.18em] text-[#365a7d] sm:text-[10px]">
              PROSTEELS — STEEL & BUILDING MATERIALS
            </span>

            {/* Right */}
            <div className="flex items-center gap-3">

              <span className="h-[8px] w-[8px] rounded-full bg-[#c51f25]" />

              <span className="text-[9px] font-semibold tracking-[0.18em] text-[#14252a] sm:text-[10px]">
                QUALITY · AVAILABILITY · TRUST
              </span>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}