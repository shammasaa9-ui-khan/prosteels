// "use client";

// import { useEffect, useRef, useState } from "react";
// import { statsData } from "@/Data/stats.data";

// export default function Status() {
//   const [started, setStarted] = useState(false);
//   const sectionRef = useRef<HTMLElement | null>(null);

//   useEffect(() => {
//     const section = sectionRef.current;

//     if (!section) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setStarted(true);
//           observer.disconnect();
//         }
//       },
//       {
//         threshold: 0.3,
//       }
//     );

//     observer.observe(section);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="w-full bg-[#e52427]"
//     >
//       <div className="mx-auto max-w-7xl px-4 md:px-8">
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
//           {statsData.map((stat, index) => (
//             <StatItem
//               key={stat.label}
//               number={stat.number}
//               suffix={stat.suffix}
//               label={stat.label}
//               started={started}
//               index={index}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// type StatItemProps = {
//   number: number;
//   suffix: string;
//   label: string;
//   started: boolean;
//   index: number;
// };

// function StatItem({
//   number,
//   suffix,
//   label,
//   started,
//   index,
// }: StatItemProps) {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     if (!started) return;

//     let startTime: number | null = null;
//     const duration = 1800;

//     const animate = (time: number) => {
//       if (!startTime) {
//         startTime = time;
//       }

//       const progress = Math.min(
//         (time - startTime) / duration,
//         1
//       );

//       // Smooth ease-out animation
//       const easeOut = 1 - Math.pow(1 - progress, 3);

//       setCount(Math.floor(easeOut * number));

//       if (progress < 1) {
//         requestAnimationFrame(animate);
//       } else {
//         setCount(number);
//       }
//     };

//     // Small delay between each counter
//     const timeout = setTimeout(() => {
//       requestAnimationFrame(animate);
//     }, index * 100);

//     return () => clearTimeout(timeout);
//   }, [started, number, index]);

//   return (
//     <div
//       className={`
//         flex min-h-[140px]
//         flex-col justify-center
//         px-5 py-7
//         md:min-h-[145px]
//         md:px-5
//         ${
//           index !== 0
//             ? "border-l border-white/25"
//             : ""
//         }
//       `}
//     >
//       {/* Number */}
//       <h3
//         className="
//           text-4xl
//           font-black
//           leading-none
//           tracking-tight
//           text-white
//           md:text-5xl
//         "
//       >
//         {count.toLocaleString()}
//         {suffix}
//       </h3>

//       {/* Label */}
//       <p
//         className="
//           mt-3
//           text-xs
//           font-medium
//           text-white
//           md:text-sm
//         "
//       >
//         {label}
//       </p>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { statsData } from "@/Data/stats.data";

export default function Status() {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#e52427]"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {statsData.map((stat, index) => (
            <StatItem
              key={stat.label}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
              started={started}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type StatItemProps = {
  number: number;
  suffix: string;
  label: string;
  started: boolean;
  index: number;
};

function StatItem({
  number,
  suffix,
  label,
  started,
  index,
}: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;

    let startTime: number | null = null;

    const duration = 1800;

    const animate = (time: number) => {
      if (!startTime) {
        startTime = time;
      }

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      // Smooth ease-out
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easeOut * number));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(number);
      }
    };

    // Slight delay between counters
    const timeout = setTimeout(() => {
      requestAnimationFrame(animate);
    }, index * 100);

    return () => clearTimeout(timeout);
  }, [started, number, index]);

  return (
    <div
      className="
        relative
        flex
        min-h-[140px]
        flex-col
        justify-center
        px-5
        py-7
        md:min-h-[145px]
        md:px-5
      "
    >
      {/* Half-height separator */}
      {index !== 0 && (
        <span
          className="
            absolute
            left-0
            top-1/2
            h-[55%]
            -translate-y-1/2
            border-l
            border-white/25
          "
        />
      )}

      {/* Number */}
      <h3
        className="
          text-4xl
          font-black
          leading-none
          tracking-tight
          text-white
          md:text-5xl
        "
      >
        {count.toLocaleString()}
        {suffix}
      </h3>

      {/* Label */}
      <p
        className="
          mt-3
          text-xs
          font-medium
          text-white
          md:text-sm
        "
      >
        {label}
      </p>
    </div>
  );
}