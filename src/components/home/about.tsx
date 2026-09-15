// import { aboutData } from "@/Data/about.data";
// import Image from "next/image";

// export default function About() {
//   return (
//     <section className="w-full bg-white pt-20 pb-11 md:pt-24 md:pb-14">
//       <div className="mx-auto max-w-6xl px-4 lg:px-6">
//         <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-11">

//           {/* ================= IMAGE ================= */}
//           <div className="relative w-full">

//             {/* Image Container */}
//             <div
//               className="
//                 relative
//                 w-full
//                 overflow-hidden
//                 rounded-tl-[85px]
//                 rounded-br-[85px]
//                 bg-white
//                 aspect-[3/2]

//                 md:rounded-tl-[120px]
//                 md:rounded-br-[120px]
//               "
//             >
//               <Image
//                 src="/images/about.png"
//                 alt={aboutData.image.alt}
//                 fill
//                 priority
//                 sizes="
//                   (max-width: 768px) 100vw,
//                   (max-width: 1024px) 50vw,
//                   600px
//                 "
//                 className="
//                   object-contain
//                   object-center
//                 "
//               />
//             </div>

//             {/* ================= EXPERIENCE BADGE ================= */}
//             <div
//               className="
//                 absolute
//                 bottom-0
//                 right-0

//                 flex
//                 h-[115px]
//                 w-[115px]
//                 flex-col
//                 items-center
//                 justify-center

//                 rounded-tl-[38px]
//                 rounded-br-[72px]

//                 bg-[#e52427]
//                 text-white

//                 md:h-[135px]
//                 md:w-[135px]
//               "
//             >
//               <span
//                 className="
//                   text-3xl
//                   font-extrabold
//                   leading-none
//                   md:text-4xl
//                 "
//               >
//                 {aboutData.experience.number}
//               </span>

//               <span
//                 className="
//                   mt-1
//                   text-center
//                   text-[11px]
//                   font-medium
//                   leading-4
//                   md:text-xs
//                 "
//               >
//                 Years of
//                 <br />
//                 strength
//               </span>
//             </div>
//           </div>

//           {/* ================= CONTENT ================= */}
//           <div>

//             {/* Eyebrow */}
//             <p
//               className="
//                 mb-2.5
//                 text-xs
//                 font-bold
//                 uppercase
//                 tracking-[0.14em]
//                 text-[#e52427]
//                 md:text-sm
//               "
//             >
//               {aboutData.eyebrow}
//             </p>

//             {/* Heading */}
//             <h2
//               className="
//                 max-w-xl
//                 text-3xl
//                 font-extrabold
//                 leading-[1.08]
//                 text-[#161616]
//                 md:text-4xl
//                 lg:text-[46px]
//               "
//             >
//               {aboutData.title}{" "}
//               <span className="text-[#e52427]">
//                 {aboutData.highlightedTitle}
//               </span>
//             </h2>

//             {/* Description */}
//             <p
//               className="
//                 mt-4
//                 max-w-xl
//                 text-sm
//                 leading-6
//                 text-gray-600
//                 md:text-base
//               "
//             >
//               {aboutData.description}
//             </p>

//             {/* ================= FEATURES ================= */}
//             <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3.5">
//               {aboutData.features.map((feature) => (
//                 <div
//                   key={feature}
//                   className="flex items-center gap-2.5"
//                 >
//                   <span
//                     className="
//                       flex
//                       h-6
//                       w-6
//                       shrink-0
//                       items-center
//                       justify-center
//                       rounded-full
//                       bg-[#e52427]
//                       text-[10px]
//                       font-bold
//                       text-white
//                     "
//                   >
//                     ✓
//                   </span>

//                   <span
//                     className="
//                       text-xs
//                       font-semibold
//                       text-gray-800
//                       md:text-sm
//                     "
//                   >
//                     {feature}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             {/* ================= BRANCHES ================= */}
//             <div className="mt-7 border-t border-gray-200 pt-4.5">
//               <h3
//                 className="
//                   text-base
//                   font-bold
//                   text-[#161616]
//                   md:text-lg
//                 "
//               >
//                 {aboutData.branches.title}
//               </h3>

//               <div className="mt-2.5 flex flex-wrap gap-2">
//                 {aboutData.branches.items.map((branch) => (
//                   <span
//                     key={branch}
//                     className="
//                       rounded-full
//                       bg-gray-100
//                       px-3.5
//                       py-1.5
//                       text-[11px]
//                       font-medium
//                       text-gray-700
//                       md:text-xs
//                     "
//                   >
//                     {branch}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {/* ================= CTA ================= */}
//             <div className="mt-6">
//               <a
//                 href={aboutData.cta.href}
//                 className="
//                   inline-flex
//                   items-center
//                   gap-2
//                   rounded-full
//                   bg-[#e52427]
//                   px-5
//                   py-2.5
//                   text-xs
//                   font-bold
//                   text-white
//                   transition-all
//                   duration-300
//                   hover:bg-[#c91d20]
//                   hover:gap-3
//                   md:text-sm
//                 "
//               >
//                 {aboutData.cta.label}
//                 <span aria-hidden="true">→</span>
//               </a>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { aboutData } from "@/Data/about.data";
import Image from "next/image";

export default function About() {
  return (
    <section className="hidden sm:block w-full bg-white pt-20 pb-11 md:pt-24 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-11">

          {/* ================= IMAGE ================= */}
          <div className="relative w-full">

            {/* Image Container */}
            <div
              className="
                relative
                w-full
                overflow-hidden
                rounded-tl-[85px]
                rounded-br-[85px]
                bg-white
                aspect-[3/2]
                md:rounded-tl-[120px]
                md:rounded-br-[120px]
              "
            >
              <Image
                src="/images/about.png"
                alt={aboutData.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="
                  object-contain
                  object-center
                "
              />
            </div>

            {/* ================= EXPERIENCE BADGE ================= */}
            <div
              className="
                absolute
                bottom-0
                right-0
                flex
                h-[115px]
                w-[115px]
                flex-col
                items-center
                justify-center
                rounded-tl-[38px]
                rounded-br-[72px]
                bg-[#e52427]
                text-white
                md:h-[135px]
                md:w-[135px]
              "
            >
              <span
                className="
                  text-3xl
                  font-extrabold
                  leading-none
                  md:text-4xl
                "
              >
                {aboutData.experience.number}
              </span>

              <span
                className="
                  mt-1
                  text-center
                  text-[11px]
                  font-medium
                  leading-4
                  md:text-xs
                "
              >
                Years of
                <br />
                strength
              </span>
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <div>

            {/* Eyebrow */}
            <p
              className="
                mb-2.5
                text-xs
                font-bold
                uppercase
                tracking-[0.14em]
                text-[#e52427]
                md:text-sm
              "
            >
              {aboutData.eyebrow}
            </p>

            {/* Heading */}
            <h2
              className="
                max-w-xl
                text-3xl
                font-extrabold
                leading-[1.08]
                text-[#161616]
                md:text-4xl
                lg:text-[46px]
              "
            >
              {aboutData.title}{" "}
              <span className="text-[#e52427]">
                {aboutData.highlightedTitle}
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                mt-4
                max-w-xl
                text-sm
                leading-6
                text-gray-600
                md:text-base
              "
            >
              {aboutData.description}
            </p>

            {/* ================= FEATURES ================= */}
            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3.5">
              {aboutData.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5"
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#e52427]
                      text-[10px]
                      font-bold
                      text-white
                    "
                  >
                    ✓
                  </span>

                  <span
                    className="
                      text-xs
                      font-semibold
                      text-gray-800
                      md:text-sm
                    "
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* ================= BRANCHES ================= */}
            <div className="mt-7 border-t border-gray-200 pt-4">
              <h3
                className="
                  text-base
                  font-bold
                  text-[#161616]
                  md:text-lg
                "
              >
                {aboutData.branches.title}
              </h3>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {aboutData.branches.items.map((branch) => (
                  <span
                    key={branch}
                    className="
                      rounded-full
                      bg-gray-100
                      px-3.5
                      py-1.5
                      text-[11px]
                      font-medium
                      text-gray-700
                      md:text-xs
                    "
                  >
                    {branch}
                  </span>
                ))}
              </div>
            </div>

            {/* ================= CTA ================= */}
            <div className="mt-6">
              <a
                href={aboutData.cta.href}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#e52427]
                  px-5
                  py-2.5
                  text-xs
                  font-bold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#c91d20]
                  hover:gap-3
                  md:text-sm
                "
              >
                {aboutData.cta.label}
                <span aria-hidden="true">→</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}