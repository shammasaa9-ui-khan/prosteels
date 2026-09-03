"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Truck,
} from "lucide-react";
import { motion } from "framer-motion";
import { howItWorksData } from "@/Data/how_it_work.data";

const icons = [ClipboardList, FileCheck2, Truck];

export default function HowItWorks() {
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCard(
        (current) => (current + 1) % howItWorksData.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* ================= PURE WHITE BACKGROUND ================= */}
      <div className="absolute inset-0 bg-white" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ================= HEADING ================= */}
        <div className="mx-auto max-w-2xl text-center">

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#dc2626]">
            Built for construction
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[#14252a] md:text-5xl">
            HOW IT WORKS
          </h2>

        </div>

        {/* ================= CARDS ================= */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {howItWorksData.map((item, index) => {
            const Icon = icons[index] ?? CheckCircle2;
            const isActive = activeCard === index;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveCard(index)}
                onMouseEnter={() => setActiveCard(index)}
                animate={{
                  y: isActive ? -10 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                }}
                className={`
                  group
                  relative
                  overflow-hidden
                  rounded-[2rem]
                  border
                  p-7
                  text-left
                  transition-all
                  duration-500
                  ease-in-out
                  md:p-8

                  ${
                    isActive
                      ? "border-[#dc2626] bg-[#dc2626]"
                      : "border-gray-200 bg-white hover:border-[#dc2626]/30"
                  }
                `}
              >
                {/* ================= ACTIVE DECORATION ================= */}
                {isActive && (
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                )}

                {/* ================= TOP ================= */}
                <div className="relative flex items-start justify-between">

                  {/* Icon */}
                  <div
                    className={`
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl

                      ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#dc2626]/10 text-[#dc2626]"
                      }
                    `}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Step Number */}
                  <span
                    className={`
                      text-sm
                      font-bold

                      ${
                        isActive
                          ? "text-white/70"
                          : "text-slate-400"
                      }
                    `}
                  >
                    0{item.step}
                  </span>

                </div>

                {/* ================= CONTENT ================= */}
                <div className="relative mt-10">

                  <h3
                    className={`
                      text-2xl
                      font-bold

                      ${
                        isActive
                          ? "text-white"
                          : "text-[#14252a]"
                      }
                    `}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`
                      mt-4
                      text-sm
                      leading-7

                      ${
                        isActive
                          ? "text-white/80"
                          : "text-slate-500"
                      }
                    `}
                  >
                    {item.description}
                  </p>

                </div>

                {/* ================= LINE ================= */}
                <div
                  className={`
                    relative
                    mt-8
                    h-px
                    w-full

                    ${
                      isActive
                        ? "bg-white/20"
                        : "bg-gray-200"
                    }
                  `}
                >
                  <div
                    className={`
                      h-px
                      transition-all
                      duration-500

                      ${
                        isActive
                          ? "w-full bg-white"
                          : "w-0 bg-[#dc2626]"
                      }
                    `}
                  />
                </div>

              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
}