"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function AboutHero() {
  return (
    <section className="relative min-h-[733px] overflow-hidden bg-[#050505] pt-32 text-white md:pt-36 lg:pt-40">
      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      {/* RED BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(127,16,16,0.42),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_55%,rgba(80,0,0,0.16),transparent_32%)]" />

      {/* MAIN CONTENT */}
      <div
        className="
          relative
          mx-auto
          grid
          min-h-[560px]
          max-w-7xl
          items-center
          gap-14
          px-6
          pb-16
          md:px-10
          lg:grid-cols-[1.1fr_0.9fr]
          lg:px-14
        "
      >
        {/* LOGO - MOBILE FIRST */}
        <motion.div
          initial={{
            opacity: 0,
            x: 120,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.25,
            ease,
          }}
          className="
            order-1
            mx-auto
            w-full
            max-w-[500px]
            lg:order-2
          "
        >
          <motion.div
            whileHover={{
              y: -8,
              scale: 1.015,
            }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            className="relative flex flex-col items-center"
          >
            {/* IMAGE BOX */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.7,
                delay: 0.55,
                ease,
              }}
              className="
                relative
                h-[280px]
                w-[280px]
                overflow-hidden
                border-2
                border-red-600
                bg-[#071016]
                shadow-[0_0_50px_rgba(220,38,38,0.14)]
                transition-all
                duration-500
                hover:shadow-[0_0_70px_rgba(220,38,38,0.28)]
                sm:h-[370px]
                sm:w-[370px]
              "
            >
              <Image
                src="/images/aboutlogo1.png"
                alt="ProSteels"
                fill
                priority
                sizes="(max-width: 640px) 280px, 370px"
                className="object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/[0.02]" />
            </motion.div>

            {/* COMPANY NAME */}
            <motion.p
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 1,
              }}
              className="
                mt-7
                text-center
                text-sm
                font-bold
                tracking-[0.42em]
                text-red-500
              "
            >
              PROSTEELS
            </motion.p>

            {/* COMPANY CATEGORY */}
            <motion.p
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 1.1,
              }}
              className="
                mt-3
                text-center
                text-[11px]
                tracking-[0.22em]
                text-slate-400
                sm:text-xs
              "
            >
              TUBES & STEEL
              <span>
                <br />
                BUILDING MATERIALS
              </span>
            </motion.p>
          </motion.div>
        </motion.div>

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease }}
          className="
            relative
            z-10
            order-2
            lg:order-1
          "
        >
          {/* EYEBROW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-[3px] w-14 bg-red-600" />

            <span className="text-xs font-bold uppercase tracking-[0.28em] text-red-500">
              About Prosteels
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease,
            }}
            className="
              max-w-[700px]
              text-[38px]
              font-black
              leading-[0.95]
              tracking-[-0.045em]
              sm:text-6xl
              md:text-7xl
              lg:text-[76px]
            "
          >
            Built on Strength.
            <br />

            <span className="text-red-600">
              Driven by Trust.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.55,
              ease,
            }}
            className="
              mt-7
              max-w-[610px]
              text-base
              leading-7
              text-slate-300
              md:text-lg
              md:leading-8
            "
          >
            ProSteels is a steel and building materials supplier focused on
            delivering reliable products, competitive value, and dependable
            service for construction and industrial requirements.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}