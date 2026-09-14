"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { productPortfolioData } from "@/Data/About/productPortfolioData";

export default function ProductPortfolio() {
  const [activeIndex, setActiveIndex] = useState(0);

  const {
    eyebrow,
    title,
    description,
    products,
    cta,
  } = productPortfolioData;

  const activeProduct = products[activeIndex];

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === products.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [products.length]);

  return (
    <section className="w-full bg-white py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10">

        <div className="grid items-center lg:grid-cols-[0.95fr_1.05fr] lg:gap-[55px]">

          {/* LEFT */}
          <div className="max-w-[650px]">

            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.28em] text-[#ed1c24]">
              {eyebrow}
            </p>

            <h2 className="max-w-[650px] text-[38px] font-bold leading-[1.08] tracking-[-0.035em] text-black sm:text-[44px] lg:text-[50px]">
              {title}
            </h2>

            <p className="mt-6 max-w-[620px] text-[15px] leading-7 text-[#526273] sm:text-[16px]">
              {description}
            </p>

            <div className="mt-7 h-[3px] w-[94px] bg-[#ed1c24]" />

            <a
              href={cta.href}
              className="group mt-7 inline-flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.07em] text-black"
            >
              <span className="transition-colors duration-300 group-hover:text-[#ed1c24]">
                {cta.label}
              </span>

              <span className="text-[19px] transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

          {/* RIGHT */}
          <div className="mt-8 lg:mt-0">

            <div className="group relative h-[350px] w-full overflow-hidden bg-black sm:h-[380px] lg:h-[400px]">

              <Image
                key={activeProduct.id}
                src={activeProduct.image}
                alt={activeProduct.alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover transition-all duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

              {/* Number */}
              <span className="absolute left-7 top-7 text-[13px] font-medium text-white/90">
                {activeProduct.id}
              </span>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 px-7 pb-7">

                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.27em] text-[#ed1c24]">
                  {activeProduct.category}
                </p>

                <h3 className="text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[36px]">
                  {activeProduct.title}
                </h3>

                <p className="mt-3 max-w-[620px] text-[14px] leading-6 text-white/90">
                  {activeProduct.description}
                </p>

              </div>

              {/* Red border */}
              <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#ed1c24]" />

            </div>

            {/* Dots */}
            <div className="mt-5 flex items-center justify-center gap-2">

              {products.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${product.title}`}
                  className={`h-[8px] rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "w-[34px] bg-[#ed1c24]"
                      : "w-[8px] bg-[#d1d5db]"
                  }`}
                />
              ))}

            </div>

            {/* Counter */}
            <div className="mt-3 text-center text-[11px] font-medium tracking-[0.25em] text-[#9ca3af]">
              {activeProduct.id} /{" "}
              {String(products.length).padStart(2, "0")}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}