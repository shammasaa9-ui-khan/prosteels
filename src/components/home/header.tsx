/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */

"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/data/navData";
import { Menu, X, ArrowRight } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ================= DESKTOP / MOBILE NAVBAR ================= */}
      <nav
        className="
          fixed
          top-[12px]
          left-[4%]
          right-[4%]
          z-50

          h-[70px]
          md:h-[80px]

          flex
          items-center

          px-5
          sm:px-6
          md:px-10
          lg:px-[55px]
          xl:px-[78px]

          rounded-[18px]
          md:rounded-[20px]

          bg-black/30
          backdrop-blur-xl

          border
          border-white/10

          shadow-[0_8px_35px_rgba(0,0,0,0.25)]
        "
      >
        {/* ================= LOGO ================= */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="
            flex
            items-center
            w-[145px]
            sm:w-[170px]
            md:w-[190px]
            lg:w-[200px]
            shrink-0
          "
        >
          <img
            src="/images/logo%20bg1.png"
            alt="Prosteels"
            className="
              w-[190px]
              sm:w-[220px]
              md:w-[250px]
              lg:w-[280px]
              h-auto
              object-contain
            "
          />
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <div
          className="
            hidden
            lg:flex
            absolute
            left-1/2
            -translate-x-1/2

            items-center
            gap-[24px]
            xl:gap-[38px]
          "
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="
                text-white
                text-[14px]
                xl:text-[16px]
                font-semibold
                whitespace-nowrap

                transition-colors
                duration-300

                hover:text-red-500
              "
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* ================= DESKTOP GET A QUOTE ================= */}
        <Link
          href="/contact"
          className="
            hidden
            lg:flex
            ml-auto

            items-center
            gap-1.5

            px-[16px]
            xl:px-[18px]
            py-[9px]
            xl:py-[10px]

            rounded-[12px]

            bg-red-600
            hover:bg-red-700

            text-white
            text-[13px]
            xl:text-[14px]
            font-bold

            shadow-[0_6px_18px_rgba(229,35,35,0.25)]

            transition-all
            duration-300

            hover:-translate-y-[1px]
          "
        >
          Get a Quote

          <span className="text-base">
            →
          </span>
        </Link>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="
            ml-auto
            lg:hidden

            flex
            h-10
            w-10

            items-center
            justify-center

            rounded-xl

            border
            border-white/10

            bg-white/5
            backdrop-blur-md

            text-white

            transition-all
            duration-300

            hover:bg-white/10
          "
        >
          {isOpen ? (
            <X size={22} strokeWidth={2} />
          ) : (
            <Menu size={22} strokeWidth={2} />
          )}
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`
          fixed
          left-[4%]
          right-[4%]
          top-[92px]
          z-40

          lg:hidden

          overflow-hidden

          rounded-[20px]

          border
          border-white/10

          bg-[#080808]/95
          backdrop-blur-2xl

          shadow-[0_15px_50px_rgba(0,0,0,0.45)]

          transition-all
          duration-300
          ease-out

          ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }
        `}
      >
        <div className="p-4">
          {/* ================= MOBILE LINKS ================= */}
          <div className="flex flex-col">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="
                  flex
                  items-center
                  justify-between

                  rounded-xl

                  px-4
                  py-3.5

                  text-[15px]
                  font-semibold
                  text-white

                  transition-all
                  duration-300

                  hover:bg-white/5
                  hover:text-red-500
                "
              >
                <span>{item.name}</span>

                <ArrowRight
                  size={16}
                  className="
                    text-white/30
                    transition-transform
                    duration-300
                  "
                />
              </Link>
            ))}
          </div>

          {/* ================= MOBILE QUOTE BUTTON ================= */}
          <div className="mt-3 border-t border-white/10 pt-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2

                rounded-xl

                bg-red-600
                hover:bg-red-700

                px-5
                py-3.5

                text-sm
                font-bold
                text-white

                shadow-[0_6px_18px_rgba(229,35,35,0.25)]

                transition-all
                duration-300

                hover:-translate-y-[1px]
              "
            >
              Get a Quote

              <span className="text-base">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MOBILE OVERLAY ================= */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
          className="
            fixed
            inset-0
            z-30

            lg:hidden

            bg-black/30
            backdrop-blur-[2px]
          "
        />
      )}
    </>
  );
};

export default Navbar;