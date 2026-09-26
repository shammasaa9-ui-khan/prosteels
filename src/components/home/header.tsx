// // // function AnimatedText({ text }: { text: string }) {
// // //   return (
// // //     <span className="inline-flex overflow-hidden">
// // //       {text.split("").map((letter, index) => (
// // //         <motion.span
// // //           key={`${letter}-${index}`}
// // //           initial={{ opacity: 0, y: 12 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{
// // //             duration: 0.35,
// // //             delay: index * 0.025,
// // //           }}
// // //         >
// // //           {letter === " " ? "\u00A0" : letter}
// // //         </motion.span>
// // //       ))}
// // //     </span>
// // //   );
// // // }

// // "use client";

// // import Link from "next/link";
// // import { useState } from "react";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { ArrowRight, Menu, X } from "lucide-react";
// // import { navItems } from "@/data/navData";

// // const navContainer = {
// //   hidden: {},
// //   visible: {
// //     transition: {
// //       staggerChildren: 0.08,
// //       delayChildren: 0.25,
// //     },
// //   },
// // };

// // const navItem = {
// //   hidden: { opacity: 0, y: -10 },
// //   visible: { opacity: 1, y: 0 },
// // };

// // function AnimatedText({ text }: { text: string }) {
// //   return (
// //     <span className="inline-flex overflow-hidden">
// //       {text.split("").map((letter, index) => (
// //         <motion.span
// //           key={`${letter}-${index}`}
// //           initial={{ opacity: 0, y: 12 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{
// //             duration: 0.35,
// //             delay: index * 0.025,
// //           }}
// //         >
// //           {letter === " " ? "\u00A0" : letter}
// //         </motion.span>
// //       ))}
// //     </span>
// //   );
// // }

// // export default function Navbar() {
// //   const [isOpen, setIsOpen] = useState(false);

// //   return (
// //     <>
// //       <motion.nav
// //         initial={{ opacity: 0, y: -24 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.65, ease: "easeOut" }}
// //         className="fixed left-[4%] right-[4%] top-3 z-50 flex h-[70px] items-center rounded-[18px] border border-white/15 bg-[#101010]/75 px-5 shadow-[0_10px_35px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-6 md:h-20 md:rounded-[20px] md:px-10 lg:px-14"
// //       >
// //         <Link
// //           href="/"
// //           onClick={() => setIsOpen(false)}
// //           className="flex w-[155px] shrink-0 items-center sm:w-[175px] md:w-[190px]"
// //         >
// //           <img
// //             src="/images/logo%20bg1.webp"
// //             alt="Prosteels"
// //             className="h-auto w-full object-contain"
// //           />
// //         </Link>

// //         <motion.div
// //           variants={navContainer}
// //           initial="hidden"
// //           animate="visible"
// //           className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-10"
// //         >
// //           {navItems.map((item) => (
// //             <motion.div key={item.name} variants={navItem}>
// //               <Link
// //                 href={item.href}
// //                 className="group relative py-2 text-sm font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:text-white xl:text-[15px]"
// //               >
// //                 <AnimatedText text={item.name} />

// //                 <span className="absolute bottom-0 left-0 h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
// //               </Link>
// //             </motion.div>
// //           ))}
// //         </motion.div>

// //         <motion.div
// //           initial={{ opacity: 0, scale: 0.9 }}
// //           animate={{ opacity: 1, scale: 1 }}
// //           transition={{ duration: 0.4, delay: 0.55 }}
// //           className="ml-auto hidden lg:block"
// //         >
// //           <Link
// //             href="/contact"
// //             className="group flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(220,38,38,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700"
// //           >
// //             <AnimatedText text="Get a Quote" />

// //             <ArrowRight
// //               size={16}
// //               className="transition-transform duration-300 group-hover:translate-x-1"
// //             />
// //           </Link>
// //         </motion.div>

// //         <button
// //           type="button"
// //           onClick={() => setIsOpen((current) => !current)}
// //           aria-label={isOpen ? "Close menu" : "Open menu"}
// //           aria-expanded={isOpen}
// //           className="ml-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition duration-300 hover:bg-white/15 lg:hidden"
// //         >
// //           {isOpen ? <X size={21} /> : <Menu size={22} />}
// //         </button>
// //       </motion.nav>

// //       <AnimatePresence>
// //         {isOpen && (
// //           <>
// //             <motion.button
// //               type="button"
// //               aria-label="Close menu"
// //               onClick={() => setIsOpen(false)}
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               exit={{ opacity: 0 }}
// //               className="fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px] lg:hidden"
// //             />

// //             <motion.div
// //               initial={{ opacity: 0, y: -18, scale: 0.98 }}
// //               animate={{ opacity: 1, y: 0, scale: 1 }}
// //               exit={{ opacity: 0, y: -18, scale: 0.98 }}
// //               transition={{ duration: 0.25, ease: "easeOut" }}
// //               className="fixed left-[4%] right-[4%] top-[94px] z-40 overflow-hidden rounded-[20px] border border-white/15 bg-[#101010]/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:hidden"
// //             >
// //               <motion.div
// //                 variants={navContainer}
// //                 initial="hidden"
// //                 animate="visible"
// //                 className="flex flex-col"
// //               >
// //                 {navItems.map((item) => (
// //                   <motion.div key={item.name} variants={navItem}>
// //                     <Link
// //                       href={item.href}
// //                       onClick={() => setIsOpen(false)}
// //                       className="group flex items-center justify-between rounded-xl px-4 py-4 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-white/10 hover:text-red-400"
// //                     >
// //                       <span>{item.name}</span>

// //                       <ArrowRight
// //                         size={17}
// //                         className="text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-red-400"
// //                       />
// //                     </Link>
// //                   </motion.div>
// //                 ))}
// //               </motion.div>

// //               <motion.div
// //                 initial={{ opacity: 0, y: 10 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: 0.35 }}
// //                 className="mt-3 border-t border-white/10 pt-3"
// //               >
// //                 <Link
// //                   href="/contact"
// //                   onClick={() => setIsOpen(false)}
// //                   className="group flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-red-700"
// //                 >
// //                   Get a Quote

// //                   <ArrowRight
// //                     size={17}
// //                     className="transition-transform duration-300 group-hover:translate-x-1"
// //                   />
// //                 </Link>
// //               </motion.div>
// //             </motion.div>
// //           </>
// //         )}
// //       </AnimatePresence>
// //     </>
// //   );
// // }

// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { ArrowRight, Menu, X } from "lucide-react";
// import { navItems } from "@/data/navData";

// const navContainer = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.08,
//       delayChildren: 0.2,
//     },
//   },
// };

// const navItem = {
//   hidden: { opacity: 0, y: -10 },
//   visible: { opacity: 1, y: 0 },
// };

// function AnimatedText({ text }: { text: string }) {
//   return (
//     <span className="inline-flex overflow-hidden">
//       {text.split("").map((letter, index) => (
//         <span
//           key={`${letter}-${index}`}
//           className="inline-block overflow-hidden"
//         >
//           <motion.span
//             initial={{ y: "120%", opacity: 0 }}
//             animate={{ y: "0%", opacity: 1 }}
//             transition={{
//               duration: 0.45,
//               delay: 0.3 + index * 0.035,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//             className="inline-block"
//           >
//             {letter === " " ? "\u00A0" : letter}
//           </motion.span>
//         </span>
//       ))}
//     </span>
//   );
// }

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <>
//       <motion.nav
//         initial={{ opacity: 0, y: -24 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.65, ease: "easeOut" }}
//         className="fixed left-[4%] right-[4%] top-3 z-50 flex h-[70px] items-center rounded-[18px] border border-white/15 bg-[#101010]/75 px-5 shadow-[0_10px_35px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-6 md:h-20 md:rounded-[20px] md:px-10 lg:px-14"
//       >
//         <Link
//           href="/"
//           onClick={() => setIsOpen(false)}
//           className="flex w-[155px] shrink-0 items-center sm:w-[175px] md:w-[190px]"
//         >
//           <img
//             src="/images/logo%20bg1.webp"
//             alt="Prosteels"
//             className="h-auto w-full object-contain"
//           />
//         </Link>

//         <motion.div
//           variants={navContainer}
//           initial="hidden"
//           animate="visible"
//           className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-10"
//         >
//           {navItems.map((item) => (
//             <motion.div key={item.name} variants={navItem}>
//               <Link
//                 href={item.href}
//                 className="group relative py-2 text-sm font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:text-white xl:text-[15px]"
//               >
//                 <AnimatedText text={item.name} />

//                 <span className="absolute bottom-0 left-0 h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
//               </Link>
//             </motion.div>
//           ))}
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.4, delay: 0.6 }}
//           className="ml-auto hidden lg:block"
//         >
//           <Link
//             href="/contact"
//             className="group flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(220,38,38,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700"
//           >
//             <AnimatedText text="Get a Quote" />

//             <ArrowRight
//               size={16}
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             />
//           </Link>
//         </motion.div>

//         <button
//           type="button"
//           onClick={() => setIsOpen((current) => !current)}
//           aria-label={isOpen ? "Close menu" : "Open menu"}
//           aria-expanded={isOpen}
//           className="ml-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition duration-300 hover:bg-white/15 lg:hidden"
//         >
//           {isOpen ? <X size={21} /> : <Menu size={22} />}
//         </button>
//       </motion.nav>

//       <AnimatePresence>
//         {isOpen && (
//           <>
//             <motion.button
//               type="button"
//               aria-label="Close menu"
//               onClick={() => setIsOpen(false)}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px] lg:hidden"
//             />

//             <motion.div
//               initial={{ opacity: 0, y: -18, scale: 0.98 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: -18, scale: 0.98 }}
//               transition={{ duration: 0.25, ease: "easeOut" }}
//               className="fixed left-[4%] right-[4%] top-[94px] z-40 overflow-hidden rounded-[20px] border border-white/15 bg-[#101010]/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:hidden"
//             >
//               <motion.div
//                 variants={navContainer}
//                 initial="hidden"
//                 animate="visible"
//                 className="flex flex-col"
//               >
//                 {navItems.map((item) => (
//                   <motion.div key={item.name} variants={navItem}>
//                     <Link
//                       href={item.href}
//                       onClick={() => setIsOpen(false)}
//                       className="group flex items-center justify-between rounded-xl px-4 py-4 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-white/10 hover:text-red-400"
//                     >
//                       <AnimatedText text={item.name} />

//                       <ArrowRight
//                         size={17}
//                         className="text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-red-400"
//                       />
//                     </Link>
//                   </motion.div>
//                 ))}
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4 }}
//                 className="mt-3 border-t border-white/10 pt-3"
//               >
//                 <Link
//                   href="/contact"
//                   onClick={() => setIsOpen(false)}
//                   className="group flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-red-700"
//                 >
//                   Get a Quote

//                   <ArrowRight
//                     size={17}
//                     className="transition-transform duration-300 group-hover:translate-x-1"
//                   />
//                 </Link>
//               </motion.div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navItems } from "@/Data/navData";

const navContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const navItem = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
};

function HoverNavText({ text, isScrolled }: { text: string; isScrolled: boolean }) {
  return (
    <span className="relative block h-5 overflow-hidden">
      {/* Default text: moves down on hover */}
      <span
        className={`block transition-transform duration-300 ease-out group-hover:translate-y-full ${
          isScrolled ? "text-white" : "text-black font-semibold"
        }`}
      >
        {text}
      </span>

      {/* Red text: comes from top on hover */}
      <span className="absolute left-0 top-0 block -translate-y-full text-red-600 transition-transform duration-300 ease-out group-hover:translate-y-0">
        {text}
      </span>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHomePage = pathname === "/";
  const isDarkNavbar = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className={`fixed left-0 right-0 top-0 z-50 flex h-[70px] items-center px-4 sm:left-[4%] sm:right-[4%] sm:top-3 sm:rounded-[18px] sm:px-6 md:h-20 md:rounded-[20px] md:px-10 lg:px-14 transition-all duration-300 ${
          isDarkNavbar
            ? "border-b sm:border border-white/15 bg-[#101010]/75 shadow-[0_10px_35px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : "border-transparent bg-transparent shadow-none backdrop-blur-none"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex w-[155px] shrink-0 items-center sm:w-[175px] md:w-[190px]"
        >
          <img
            src={isDarkNavbar ? "/images/logo bg1.webp" : "/images/logo bg.webp"}
            alt="Prosteels"
            className="h-auto w-full object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <motion.div
          variants={navContainer}
          initial="hidden"
          animate="visible"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-10"
        >
          {navItems.map((item) => (
            <motion.div key={item.name} variants={navItem}>
              <Link
                href={item.href}
                className="group relative block text-sm font-semibold tracking-[0.01em] xl:text-[15px]"
              >
                <HoverNavText text={item.name} isScrolled={isDarkNavbar} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Desktop quote button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="ml-auto hidden lg:block"
        >
          <Link
            href="/get-a-quote"
            className="group flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(220,38,38,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700"
          >
            Get a Quote

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className={`ml-auto flex h-10 w-10 items-center justify-center rounded-xl border transition duration-300 lg:hidden ${
            isDarkNavbar
              ? "border-white/15 bg-white/5 text-white hover:bg-white/15"
              : "border-black/20 bg-black/10 text-black hover:bg-black/20"
          }`}
        >
          {isOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px] lg:hidden"
            />

            {/* Mobile menu */}
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed left-0 right-0 sm:left-[4%] sm:right-[4%] top-[70px] sm:top-[94px] z-40 overflow-hidden rounded-b-[20px] sm:rounded-[20px] border-b sm:border border-white/15 bg-[#101010]/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:hidden"
            >
              <motion.div
                variants={navContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col"
              >
                {navItems.map((item) => (
                  <motion.div key={item.name} variants={navItem}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center justify-between rounded-xl px-4 py-4 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-white/10 hover:text-red-400"
                    >
                      <span>{item.name}</span>

                      <ArrowRight
                        size={17}
                        className="text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-red-400"
                      />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mt-3 border-t border-white/10 pt-3">
                <Link
                  href="/get-a-quote"
                  onClick={() => setIsOpen(false)}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-red-700"
                >
                  Get a Quote

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}