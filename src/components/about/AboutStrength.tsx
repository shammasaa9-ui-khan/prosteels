"use client";

import { aboutData } from "@/Data/mainabout";
import { motion } from "framer-motion";
// import { aboutData } from "./about-data";

export default function AboutStrength() {
  const data = aboutData.strength;

  return (
    <section className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white md:px-12 lg:px-20">
      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-20 max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[2px] w-12 bg-[#ed1c24]" />

            <span className="text-xs font-bold tracking-[0.35em] text-[#ed1c24]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-8xl">
            {data.title}
            <br />
            <span className="text-[#ed1c24]">{data.highlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-4">
          {data.statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group border-b border-r border-white/10 p-7 md:p-10"
              >
                <Icon
                  className="mb-12 h-7 w-7 text-[#ed1c24] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />

                <div className="text-5xl font-black tracking-tight md:text-6xl">
                  {stat.value}
                </div>

                <p className="mt-3 max-w-[150px] text-sm leading-6 text-white/50">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}