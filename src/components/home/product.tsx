"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { productsData } from "@/Data/product.data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProductsSections() {
  const [active, setActive] = useState(0);

  const total = productsData.length;

  /* =========================================================
     NEXT SLIDE
  ========================================================== */

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % total);
  };

  /* =========================================================
     PREVIOUS SLIDE
  ========================================================== */

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + total) % total);
  };

  /* =========================================================
     DESKTOP ONLY AUTO SLIDE

     Desktop >= 1024px  → AUTO SLIDE
     Tablet  < 1024px   → NO AUTO SLIDE
     Mobile  < 1024px   → NO AUTO SLIDE

     Interval: 5 seconds
  ========================================================== */

  useEffect(() => {
    if (total <= 1) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    let interval: ReturnType<typeof setInterval> | null = null;

    const startAutoSlide = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }

      if (mediaQuery.matches) {
        interval = setInterval(() => {
          setActive((prev) => (prev + 1) % total);
        }, 5000);
      }
    };

    // Start on page load
    startAutoSlide();

    // Detect desktop/mobile change
    const handleMediaChange = () => {
      startAutoSlide();
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      if (interval) {
        clearInterval(interval);
      }

      mediaQuery.removeEventListener(
        "change",
        handleMediaChange
      );
    };
  }, [total]);

  /* =========================================================
     CALCULATE CARD POSITION
  ========================================================== */

  const getPosition = (index: number) => {
    let diff = index - active;

    if (diff > total / 2) {
      diff -= total;
    }

    if (diff <= -total / 2) {
      diff += total;
    }

    return diff;
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#050505]
        pt-28
        pb-14
        text-white
        md:pt-36
        md:pb-20
      "
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[350px]
            w-[350px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-blue-600/10
            blur-[100px]
          "
        />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-5
          sm:px-6
          lg:px-8
        "
      >
        {/* ===================================================
            HEADING
        ==================================================== */}

        <div className="mx-auto max-w-3xl text-center">
          <p
            className="
              mb-3
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-blue-400
            "
          >
            Our Collection
          </p>

          <h2
            className="
              text-3xl
              font-bold
              tracking-tight
              text-white
              sm:text-4xl
              md:text-5xl
            "
          >
            Our Products
          </h2>
        </div>

        {/* ===================================================
            PRODUCT CAROUSEL

            MOBILE:
            280 x 400

            SMALL:
            290 x 410

            TABLET:
            300 x 420

            DESKTOP:
            290 x 380
        ==================================================== */}

        <div
          className="
            relative
            mx-auto
            mt-12
            h-[460px]
            w-full
            max-w-[1050px]
            [perspective:1400px]

            sm:mt-14
            sm:h-[470px]

            md:mt-16
            md:h-[480px]

            lg:h-[410px]
          "
        >
          {productsData.map((product, index) => {
            const position = getPosition(index);

            const isCenter = position === 0;

            const productWithDescription =
              product as typeof product & {
                description?: string;
              };

            return (
              <motion.div
                key={`${product.id}-${index}`}
                onClick={() => {
                  if (!isCenter && Math.abs(position) <= 2) {
                    setActive(index);
                  }
                }}
                className={`
                  absolute
                  left-1/2
                  top-1/2

                  /* =========================
                     MOBILE
                  ========================== */

                  h-[400px]
                  w-[280px]

                  ${!isCenter && Math.abs(position) <= 2 ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"}

                  /* =========================
                     SMALL MOBILE
                  ========================== */

                  sm:h-[410px]
                  sm:w-[290px]

                  /* =========================
                     TABLET
                  ========================== */

                  md:h-[420px]
                  md:w-[300px]

                  /* =========================
                     DESKTOP
                     ORIGINAL SIZE
                  ========================== */

                  lg:h-[380px]
                  lg:w-[290px]
                `}
                initial={false}
                animate={{
                  /* =================================================
                     HORIZONTAL POSITION
                  ================================================== */

                  x:
                    position === 0
                      ? "-50%"
                      : position === -1
                        ? "calc(-50% - 275px)"
                        : position === 1
                          ? "calc(-50% + 275px)"
                          : position === -2
                            ? "calc(-50% - 470px)"
                            : position === 2
                              ? "calc(-50% + 470px)"
                              : position < 0
                                ? "calc(-50% - 600px)"
                                : "calc(-50% + 600px)",

                  /* =================================================
                     VERTICAL POSITION
                  ================================================== */

                  y: "-50%",

                  /* =================================================
                     SCALE
                  ================================================== */

                  scale:
                    isCenter
                      ? 1
                      : Math.abs(position) === 1
                        ? 0.78
                        : Math.abs(position) === 2
                          ? 0.6
                          : 0.5,

                  /* =================================================
                     3D ROTATION
                  ================================================== */

                  rotateY:
                    position === 0
                      ? 0
                      : position === -1
                        ? 26
                        : position === 1
                          ? -26
                          : position === -2
                            ? 38
                            : position === 2
                              ? -38
                              : position < 0
                                ? 45
                                : -45,

                  /* =================================================
                     Z ROTATION
                  ================================================== */

                  rotateZ:
                    position === -1
                      ? -3
                      : position === 1
                        ? 3
                        : 0,

                  /* =================================================
                     OPACITY
                  ================================================== */

                  opacity:
                    Math.abs(position) > 2
                      ? 0
                      : position === 0
                        ? 1
                        : 0.5,

                  /* =================================================
                     Z INDEX
                  ================================================== */

                  zIndex:
                    position === 0
                      ? 30
                      : Math.abs(position) === 1
                        ? 20
                        : Math.abs(position) === 2
                          ? 10
                          : 0,
                }}
                transition={{
                  duration: 0.8,
                  ease,
                }}
                /* =================================================
                   DRAG / SWIPE
                ================================================== */

                drag="x"
                dragConstraints={{
                  left: 0,
                  right: 0,
                }}
                dragElastic={0.15}
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  const swipeDistance = info.offset.x;

                  const swipeVelocity = info.velocity.x;

                  /* LEFT → NEXT */

                  if (
                    swipeDistance < -70 ||
                    swipeVelocity < -500
                  ) {
                    nextSlide();
                  }

                  /* RIGHT → PREVIOUS */

                  else if (
                    swipeDistance > 70 ||
                    swipeVelocity > 500
                  ) {
                    prevSlide();
                  }
                }}
                style={{
                  transformStyle: "preserve-3d",
                  touchAction: "pan-y",
                  pointerEvents: Math.abs(position) > 2 ? "none" : "auto",
                }}
              >
                {/* =================================================
                    CARD
                ================================================== */}

                <div
                  className={`
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-[24px]
                    border
                    bg-[#111]
                    shadow-2xl

                    ${
                      isCenter
                        ? "border-white/15 shadow-black/50"
                        : "border-white/5"
                    }
                  `}
                >
                  {/* =================================================
                      IMAGE

                      IMPORTANT:
                      No priority={isCenter}
                      This avoids the Next.js preload selector error.
                  ================================================== */}

                  <div className="absolute inset-0">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 639px) 280px, (max-width: 767px) 290px, (max-width: 1023px) 300px, 290px"
                      className={`
                        object-cover
                        transition-transform
                        duration-700

                        ${
                          isCenter
                            ? "scale-100"
                            : "scale-110"
                        }
                      `}
                    />

                    {/* IMAGE OVERLAY */}

                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/50
                        to-transparent
                      "
                    />

                    {/* BOTTOM GRADIENT */}

                    <div
                      className="
                        absolute
                        bottom-0
                        left-0
                        right-0
                        h-40
                        bg-gradient-to-t
                        from-black/80
                        to-transparent
                      "
                    />
                  </div>

                  {/* =================================================
                      PRODUCT NUMBER
                  ================================================== */}

                  <div className="absolute right-4 top-4">
                    <div
                      className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/20
                        bg-black/30
                        text-[11px]
                        font-semibold
                        text-white
                        backdrop-blur-md
                      "
                    >
                      {product.id}
                    </div>
                  </div>

                  {/* =================================================
                      PRODUCT CONTENT
                  ================================================== */}

                  <AnimatePresence mode="wait">
                    {isCenter && (
                      <motion.div
                        key={product.id}
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          y: -15,
                        }}
                        transition={{
                          duration: 0.4,
                        }}
                        className="
                          absolute
                          bottom-0
                          left-0
                          right-0
                          p-5
                          md:p-6
                        "
                      >
                        {/* CATEGORY */}

                        <p
                          className="
                            mb-2
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.18em]
                            text-blue-400
                          "
                        >
                          {product.category}
                        </p>

                        {/* TITLE */}

                        <h3
                          className="
                            text-2xl
                            font-bold
                            text-white
                            md:text-3xl
                          "
                        >
                          {product.title}
                        </h3>

                        {/* DESCRIPTION */}

                        {productWithDescription.description && (
                          <p
                            className="
                              mt-2
                              text-xs
                              leading-5
                              text-white/60
                              md:text-sm
                            "
                          >
                            {
                              productWithDescription.description
                            }
                          </p>
                        )}

                        {/* VIEW PRODUCT */}
{/* 
                        <Link
                          href={`/product`}
                          className="
                            mt-4
                            inline-flex
                            items-center
                            rounded-full
                            bg-white
                            px-5
                            py-2.5
                            text-xs
                            font-semibold
                            text-black
                            transition-all
                            duration-300

                            hover:bg-blue-600
                            hover:text-white
                            hover:shadow-lg
                            hover:shadow-blue-600/20
                          "
                        >
                          View Product

                          <span className="ml-2">
                            →
                          </span>
                        </Link> */}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =====================================================
            ARROW CONTROLS

            NO DOTS
        ====================================================== */}

        <div
          className="
            mt-2
            flex
            items-center
            justify-center
            gap-5
          "
        >
          {/* PREVIOUS */}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous product"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/5
              text-white
              transition-all
              duration-300

              hover:border-blue-500/40
              hover:bg-blue-600
            "
          >
            ←
          </button>

          {/* NEXT */}

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next product"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/5
              text-white
              transition-all
              duration-300

              hover:border-blue-500/40
              hover:bg-blue-600
            "
          >
            →
          </button>
        </div>

        {/* =====================================================
            SWIPE HINT
        ====================================================== */}

       

        {/* =====================================================
            BOTTOM TEXT
        ====================================================== */}

        <div className="mt-5 text-center">
          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-white/30
            "
          >
            Quality Steel • Reliable Supply • Trusted Service
          </p>
        </div>
      </div>
    </section>
  );
}