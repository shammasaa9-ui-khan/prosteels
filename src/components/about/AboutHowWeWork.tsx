"use client";

import { howWeServeData } from "@/Data/About/how_we_serve.data";
import { motion } from "framer-motion";

export default function HowWeServe() {
  const data = howWeServeData;

  return (
    <section className="relative overflow-hidden bg-[#050505] px-6 py-20 text-white md:px-12 md:py-28 lg:px-20">
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_15%_20%,rgba(237,28,36,0.10),transparent_35%)]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 max-w-4xl md:mb-16"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[2px] w-12 bg-[#ed1c24]" />

            <span className="text-xs font-bold tracking-[0.35em] text-[#ed1c24]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl font-black leading-[1] tracking-[-0.03em] text-white md:text-5xl lg:text-6xl">
            {data.title}
            <br />

            <span className="text-[#ed1c24]">
              {data.highlight}
            </span>
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-white/50 md:text-base">
            {data.description}
          </p>
        </motion.div>

        {/* Features */}
        <div className="flex w-full gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
          {data.features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                className="
                  group
                  relative
                  min-h-[320px]
                  w-[82vw] max-w-[320px] shrink-0 snap-center sm:w-auto
                  overflow-hidden
                  border
                  border-white/10
                  bg-[#111]
                  p-7
                  transition-all
                  duration-500
                  hover:border-[#ed1c24]/50
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
                  md:p-8
                "
                style={{
                  backgroundImage: "url('/images/homecard.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Dark Overlay */}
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

                {/* Red Glow */}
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

                {/* Top */}
                <div className="relative z-10 flex items-start justify-between">
                  {/* Number */}
                  <span
                    className="
                      text-xs
                      font-bold
                      tracking-[0.25em]
                      text-[#ed1c24]
                    "
                  >
                    {feature.id}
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
                      border-[#ed1c24]/40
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

                {/* Content */}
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
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-sm
                      leading-6
                      text-white/65
                    "
                  >
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Red Line */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    z-20
                    h-[2px]
                    w-0
                    bg-[#ed1c24]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}