// components/FAQ.tsx
"use client";

import { faqData } from "@/Data/faq.data";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="relative overflow-hidden bg-white pt-14 pb-4 text-black md:pt-20 md:pb-6 scroll-mt-24">

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">

        {/* Header */}
        <div className="mb-10 text-center md:mb-12">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-red-600" />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-600">
              Frequently Asked Questions
            </span>

            <span className="h-[2px] w-10 bg-red-600" />
          </div>

          <h2
            className="
              text-3xl
              font-extrabold
              tracking-tight
              text-black
              sm:text-4xl
            "
          >
            FAQ
          </h2>

        </div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-4">

          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="w-full">

                <div
                  className={`
                    group
                    overflow-hidden
                    rounded-xl
                    border
                    bg-white
                    transition-all
                    duration-300
                    ${
                      isOpen
                        ? "border-red-600/40 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                        : "border-black/10 hover:border-red-600/30 hover:shadow-md"
                    }
                  `}
                >

                  {/* Question */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="
                      flex
                      w-full
                      items-center
                      justify-between
                      px-6
                      py-5
                      text-left
                      text-sm
                      font-semibold
                      leading-snug
                      text-black
                      transition
                      sm:text-base
                    "
                  >

                    <span className="pr-4">
                      {item.question}
                    </span>

                    {/* Arrow */}
                    <span
                      className={`
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        transition-all
                        duration-300
                        ${
                          isOpen
                            ? "border-red-600 bg-red-600 text-white"
                            : "border-black/10 bg-black/[0.03] text-black/50 group-hover:border-red-600/30 group-hover:text-red-600"
                        }
                      `}
                    >
                      <svg
                        className={`
                          h-4
                          w-4
                          transform
                          transition-transform
                          duration-300
                          ${isOpen ? "rotate-180" : ""}
                        `}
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

                  {/* Answer */}
                  {isOpen && (
                    <div
                      className="
                        border-t
                        border-black/10
                        px-6
                        pb-6
                        pt-4
                        text-xs
                        leading-6
                        text-black/60
                        sm:text-sm
                      "
                    >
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