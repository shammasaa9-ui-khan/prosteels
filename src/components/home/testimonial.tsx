// components/Testimonials.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { testimonials } from "@/Data/testimonial.data";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="overflow-hidden bg-[#030303] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Testimonials
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 shadow-2xl">

          {/* Card Background Image */}
          <Image
            src="/images/Testimonial.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="absolute inset-0 h-full w-full object-cover"
            priority
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* Card Content */}
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col items-center gap-8 md:flex-row">

              {/* Profile Image */}
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border-2 border-[#dc2626]/40 shadow-md md:h-32 md:w-32">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  sizes="(max-width: 768px) 96px, 128px"
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">

                {/* Rating */}
                <div className="mb-3 flex justify-center gap-1 text-amber-400 md:justify-start">
                  {[...Array(testimonials[currentIndex].rating)].map(
                    (_, i) => (
                      <span key={i} className="text-lg">
                        ★
                      </span>
                    )
                  )}
                </div>

                {/* Review */}
                <p className="mb-6 text-base italic leading-relaxed text-slate-200 md:text-lg">
                  &ldquo;{testimonials[currentIndex].review}&rdquo;
                </p>

                {/* Name */}
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {testimonials[currentIndex].name}
                  </h4>

                  <p className="mt-0.5 text-xs font-semibold text-[#dc2626] md:text-sm">
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>

            {/* Slider Indicators */}
            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-8 bg-[#dc2626]"
                      : "w-2.5 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}