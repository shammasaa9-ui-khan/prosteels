// components/FAQ.tsx
"use client";

import { faqData } from "@/Data/faq.data";
// import { faqData } from "@/Data/FAQ.data";
import { useState } from "react";
// import { faqData } from "../DATA/HomeData/faq.data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-10 md:py-14 bg-[#0B0F17] text-white relative overflow-hidden">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute inset-0 flex justify-center items-center">
        <div className="w-[500px] h-[250px] bg-blue-900/10 rounded-full blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-7">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">
            FAQ
          </h2>
        </div>

        {/* FAQ Items Container */}
        <div className="flex flex-col gap-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="w-full">
                <div
                  className={`group rounded-xl border border-white/[0.08] overflow-hidden transition-all duration-300 shadow-md ${
                    isOpen
                      ? "bg-gradient-to-r from-[#171e2e] via-[#1b2438] to-[#161c2b] border-white/20 shadow-blue-950/20"
                      : "bg-gradient-to-r from-[#131824]/90 via-[#171d2b]/90 to-[#111520]/90 hover:border-white/20 hover:from-[#171e2c] hover:to-[#141926]"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-slate-100 text-sm sm:text-base leading-snug transition"
                  >
                    <span className="pr-4 leading-snug">{item.question}</span>
                    <span className="shrink-0 text-slate-400 group-hover:text-white transition-colors duration-300">
                      <svg
                        className={`w-4 h-4 transform transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-blue-400" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-4 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



