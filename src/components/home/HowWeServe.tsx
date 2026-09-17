"use client";

import { useRef } from "react";
import { howWeServeData } from "@/Data/About/how_we_serve.data";
import {
  ClipboardCheck,
  PackageCheck,
  Truck,
  Headphones,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  ClipboardCheck,
  PackageCheck,
  Truck,
  Headphones,
};

export default function HowWeServe() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToNext = (index: number) => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cards = container.children;
      const nextIndex = (index + 1) % cards.length;
      const nextCard = cards[nextIndex] as HTMLElement;
      if (nextCard) {
        nextCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start",
        });
      }
    }
  };
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <div className="max-w-[720px]">
          <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#ed1c24]">
            {howWeServeData.eyebrow}
          </p>

          <h2 className="text-[40px] font-bold leading-[1.08] tracking-[-0.035em] text-black sm:text-[48px] lg:text-[56px]">
            {howWeServeData.title}
            <br />
            <span className="text-[#ed1c24]">
              {howWeServeData.highlight}
            </span>
          </h2>
        </div>

        {/* FEATURES */}
        <div ref={sliderRef} className="mt-14 flex w-full gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

          {howWeServeData.features.map((feature, index) => {
            const Icon =
              iconMap[
                feature.icon.name as keyof typeof iconMap
              ] || ClipboardCheck;

            return (
              <div
                key={feature.id}
                className="
                  group relative min-h-[330px] w-full shrink-0 snap-center
                  overflow-hidden
                  border border-gray-200
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#ed1c24]
                  sm:w-auto sm:min-h-[340px]
                  lg:min-h-[350px]
                "
              >

                {/* CARD BACKGROUND */}
                <div
                  className="
                    absolute inset-0
                    bg-cover
                    bg-center
                    bg-no-repeat
                  "
                  style={{
                    backgroundImage:
                      "url('/images/homecard.webp')",
                  }}
                />

                {/* CARD CONTENT */}
                <div
                  className="
                    relative z-10
                    flex h-full min-h-[330px]
                    flex-col
                    px-6 py-8
                    sm:min-h-[340px]
                    sm:px-7
                    lg:min-h-[350px]
                    lg:px-8
                    lg:py-9
                  "
                >

                  {/* NUMBER + ICON */}
                  <div className="mb-7 flex items-center justify-between">

                    {/* Number */}
                    <span
                      className="
                        text-[12px]
                        font-semibold
                        tracking-[0.2em]
                        text-white
                      "
                    >
                      {feature.id}
                    </span>

                    {/* Icon Box */}
                    <div
                      className="
                        flex h-14 w-14
                        items-center justify-center
                        bg-white
                        transition-all duration-300
                        group-hover:bg-[#ed1c24]
                      "
                    >
                      <Icon
                        size={21}
                        strokeWidth={1.8}
                        className="
                          text-[#ed1c24]
                          transition-colors duration-300
                          group-hover:text-white
                        "
                      />
                    </div>

                  </div>

                  {/* FEATURE TITLE */}
                  <h3
                    className="
                      max-w-[250px]
                      text-[19px]
                      font-bold
                      leading-[1.25]
                      tracking-[-0.015em]
                      text-white
                    "
                  >
                    {feature.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-5
                      max-w-[290px]
                      text-[14px]
                      leading-[1.9]
                      text-white
                      sm:text-[15px]
                    "
                  >
                    {feature.description}
                  </p>

                  {/* BOTTOM CENTER ARROW MARK (Click to slide to next card - Mobile Only) */}
                  <div className="mt-8 flex items-center justify-center sm:hidden">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToNext(index);
                      }}
                      aria-label="Next slide"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#ed1c24] hover:bg-[#ed1c24] hover:text-white group-hover:border-[#ed1c24] group-hover:bg-[#ed1c24] group-hover:text-white group-hover:scale-110 shadow-md"
                    >
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}