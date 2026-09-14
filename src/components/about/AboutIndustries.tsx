"use client";

import { aboutData } from "@/Data/mainabout";
import { motion } from "framer-motion";

export default function AboutIndustries() {
  const data = aboutData.industries;

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        px-6
        py-28
        text-[#111111]
        md:px-12
        lg:px-20
      "
      style={{
        backgroundImage: "url('/images/aboutcard.webp')",
      }}
    >
      {/* ================= BACKGROUND OVERLAY ================= */}
      <div className="pointer-events-none absolute inset-0 bg-white/88" />

      {/* ================= CONTENT ================= */}
      <div className="relative mx-auto max-w-7xl">

        {/* ================= SECTION HEADER ================= */}
        <div className="mb-20">

          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-4">

            <span className="h-[2px] w-12 bg-[#ed1c24]" />

            <span className="text-xs font-bold tracking-[0.35em] text-[#b5121b]">
              {data.eyebrow}
            </span>

          </div>

          {/* Heading */}
          <h2
            className="
              max-w-5xl
              text-3xl
              font-black
              leading-[1]
              tracking-[-0.03em]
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

        </div>

        {/* ================= INDUSTRY CARDS ================= */}
        <div
          className="
            grid
            border-l
            border-t
            border-black/10
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {data.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5,
                }}
                className="
                  group
                  flex
                  min-h-[220px]
                  flex-col
                  justify-between
                  border-b
                  border-r
                  border-black/10
                  bg-white/70
                  p-7
                  transition-all
                  duration-300
                  hover:bg-[#111111]
                  hover:text-white
                  md:p-9
                "
              >

                {/* ================= ICON ================= */}
                <Icon
                  className="
                    h-8
                    w-8
                    text-[#ed1c24]
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                  strokeWidth={1.5}
                />

                {/* ================= CONTENT ================= */}
                <div>

                  {/* Number */}
                  <span
                    className="
                      mb-3
                      block
                      text-xs
                      font-bold
                      tracking-widest
                      text-black/30
                      transition-colors
                      duration-300
                      group-hover:text-white/30
                    "
                  >
                    0{index + 1}
                  </span>

                  {/* Industry Title */}
                  <h3
                    className="
                      text-xl
                      font-bold
                      md:text-2xl
                    "
                  >
                    {item.title}
                  </h3>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}