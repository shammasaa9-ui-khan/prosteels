"use client";

import { aboutData } from "@/Data/mainabout";
import { motion } from "framer-motion";

export default function AboutPillars() {
  const data = aboutData.pillars;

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
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">

          {data.items.map((item, index) => (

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
                min-h-[300px]
                overflow-hidden
                border
                border-white/10
                bg-[#080808]
                p-7
                text-white
                transition-all
                duration-500
                hover:border-white/20
                hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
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

              {/* ================= CARD CONTENT ================= */}

              <div className="relative z-10 h-full">

                {/* Number */}
                <div className="flex items-center justify-between">

                  <span
                    className="
                      text-xs
                      font-black
                      tracking-[0.2em]
                      text-white
                    "
                  >
                    {item.id}
                  </span>

                </div>

                {/* ================= FIXED CONTENT POSITION ================= */}

                <div className="absolute left-0 right-0 top-[92px]">

                  {/* Card Title */}
                  <motion.h3
                    className="
                      text-2xl
                      font-black
                      leading-[1.05]
                      tracking-tight
                      text-white
                      md:text-[28px]
                    "
                    whileHover={{
                      x: 3,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    {item.title}
                  </motion.h3>

                  {/* Card Description */}
                  <p
                    className="
                      mt-4
                      max-w-[285px]
                      text-[13px]
                      font-normal
                      leading-6
                      text-white
                    "
                  >
                    {item.description}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}