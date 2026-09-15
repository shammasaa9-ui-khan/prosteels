"use client";

import { missionVisionData } from "@/Data/About/missionVision";
import { motion } from "framer-motion";

export default function MissionVision() {
  const { mission, vision } = missionVisionData;

  return (
    <section className="relative overflow-hidden bg-black px-6 py-20 text-white sm:px-10 md:px-14 lg:px-20 lg:py-28">
      {/* Background Letters */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* M */}
        <span
          className="
            absolute
            left-[38%]
            top-[5px]
            select-none
            text-[150px]
            font-black
            leading-none
            text-white/[0.025]
            sm:text-[190px]
            md:text-[230px]
            lg:text-[270px]
          "
        >
          M
        </span>

        {/* V */}
        <span
          className="
            absolute
            right-[8%]
            top-[5px]
            select-none
            text-[150px]
            font-black
            leading-none
            text-white/[0.025]
            sm:text-[190px]
            md:text-[230px]
            lg:text-[270px]
          "
        >
          V
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1410px]">
        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* ================= MISSION ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="
              relative
              pb-6
              lg:border-r
              lg:border-white/[0.10]
              lg:pb-5
              lg:pr-20
            "
          >
            {/* Mission Label */}
            <div className="mb-6 flex items-center gap-4 lg:mb-8">
              <span className="block h-[2px] w-10 bg-red-500" />

              <span className="text-[12px] font-semibold tracking-[0.38em] text-red-500 sm:text-sm">
                {mission.label}
              </span>
            </div>

            {/* Mission Heading */}
            <h2
              className="
                max-w-[580px]
                text-[34px]
                font-black
                leading-[1.05]
                tracking-[-0.025em]
                text-white
                sm:text-[38px]
                md:text-[42px]
                lg:text-[44px]
                xl:text-[46px]
              "
            >
              {mission.title}
            </h2>

            {/* Mission Description */}
            <p
              className="
                mt-5
                max-w-[620px]
                text-[15px]
                font-normal
                leading-[1.85]
                text-neutral-400
                sm:text-[16px]
                lg:mt-7
              "
            >
              {mission.description}
            </p>

            {/* Mission Bottom Accent */}
            <div className="hidden lg:block mt-10 h-[3px] w-[70px] bg-red-500" />
          </motion.div>

          {/* ================= VISION ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: "easeOut",
            }}
            className="
              relative
              pt-6
              lg:pt-0
              lg:pl-20
            "
          >
            {/* Vision Label */}
            <div className="mb-6 flex items-center gap-4 lg:mb-8">
              <span className="block h-[2px] w-10 bg-red-500" />

              <span className="text-[12px] font-semibold tracking-[0.38em] text-red-500 sm:text-sm">
                {vision.label}
              </span>
            </div>

            {/* Vision Heading */}
            <h2
              className="
                max-w-[600px]
                text-[34px]
                font-black
                leading-[1.05]
                tracking-[-0.025em]
                text-white
                sm:text-[38px]
                md:text-[42px]
                lg:text-[44px]
                xl:text-[46px]
              "
            >
              {vision.title}
            </h2>

            {/* Vision Description */}
            <p
              className="
                mt-5
                max-w-[620px]
                text-[15px]
                font-normal
                leading-[1.85]
                text-neutral-400
                sm:text-[16px]
                lg:mt-7
              "
            >
              {vision.description}
            </p>

            {/* Vision Bottom Accent */}
            <div className="hidden lg:block mt-10 h-[3px] w-[70px] bg-red-500" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}