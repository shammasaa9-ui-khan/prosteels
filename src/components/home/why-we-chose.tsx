"use client";

import { motion } from "framer-motion";
import { whyChooseUsData } from "@/Data/why_choose_us.data";

export default function WhyChooseUs() {
  const data = whyChooseUsData;

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 text-black md:px-12 md:py-28 lg:px-20">

      {/* ================= BACKGROUND ================= */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_85%_20%,rgba(237,28,36,0.05),transparent_35%)]
        "
      />

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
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
          className="mb-14 max-w-3xl md:mb-18"
        >
          {/* Heading */}
          <h2
            className="
              text-4xl
              font-black
              leading-[1]
              tracking-[-0.03em]
              text-[#111]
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
              max-w-2xl
              text-sm
              leading-7
              text-black/55
              md:text-base
            "
          >
            {data.description}
          </p>
        </motion.div>

        {/* ================= FEATURES GRID ================= */}
        <div
          className="
            grid
            gap-5
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {data.features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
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
                  y: -6,
                }}
                className="
                  group
                  relative
                  flex
                  min-h-[300px]
                  flex-col
                  justify-between
                  overflow-hidden
                  rounded-sm
                  border
                  border-black/10
                  bg-cover
                  bg-center
                  p-7
                  shadow-sm
                  transition-all
                  duration-500
                  hover:border-[#ed1c24]/40
                  hover:shadow-xl
                  md:p-8
                "
                style={{
                  backgroundImage:
                    "url('/images/homecard.webp')",
                }}
              >

                {/* ================= RED GLOW ================= */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-40
                    w-40
                    rounded-full
                    bg-[#ed1c24]/20
                    opacity-0
                    blur-3xl
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* ================= TOP ================= */}
                <div className="relative z-10 flex items-start justify-between">

                  {/* Number */}
                  <span
                    className="
                      text-xs
                      font-bold
                      tracking-[0.25em]
                      text-white/50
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
                      border-white
                      bg-white
                      text-[#ed1c24]
                      transition-all
                      duration-500
                      group-hover:border-[#ed1c24]
                      group-hover:bg-[#ed1c24]
                    "
                  >
                    <Icon
                      className="
                        h-6
                        w-6
                        text-[#ed1c24]
                        transition-all
                        duration-500
                        group-hover:scale-110
                        group-hover:text-white
                      "
                      strokeWidth={1.5}
                    />
                  </div>

                </div>

                {/* ================= CONTENT ================= */}
                <div className="relative z-10 mt-12">

                  {/* Title */}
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

                  {/* Description */}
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

                {/* ================= HOVER ONLY RED LINE ================= */}
                <div
                  className="
                    relative
                    z-10
                    mt-8
                    h-[2px]
                    w-0
                    bg-[#ed1c24]
                    opacity-0
                    transition-all
                    duration-500
                    ease-out
                    group-hover:w-[62px]
                    group-hover:opacity-100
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