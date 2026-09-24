import { aboutData } from "@/Data/about.data";
import Image from "next/image";

export default function About() {
  return (
    <section className="w-full bg-white py-12 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* ================= IMAGE CONTAINER ================= */}
          <div className="relative w-full">

            {/* Main Image */}
            <div
              className="
                relative
                w-full
                overflow-hidden
                rounded-tl-[60px]
                rounded-br-[60px]
                bg-white
                aspect-[4/3]
                sm:aspect-[3/2]
                sm:rounded-tl-[100px]
                sm:rounded-br-[100px]
                md:rounded-tl-[120px]
                md:rounded-br-[120px]
                shadow-md
              "
            >
              <Image
                src="/images/about.webp"
                alt={aboutData.image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="
                  object-cover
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
                h-[95px]
                w-[95px]
                flex-col
                items-center
                justify-center
                rounded-tl-[30px]
                rounded-br-[60px]
                bg-[#e52427]
                text-white
                shadow-lg
                sm:h-[120px]
                sm:w-[120px]
                sm:rounded-tl-[38px]
                sm:rounded-br-[72px]
                md:h-[135px]
                md:w-[135px]
              "
            >
              <span
                className="
                  text-2xl
                  font-extrabold
                  leading-none
                  sm:text-3xl
                  md:text-4xl
                "
              >
                {aboutData.experience.number}
              </span>

              <span
                className="
                  mt-1
                  text-center
                  text-[10px]
                  font-medium
                  leading-3
                  sm:text-[11px]
                  sm:leading-4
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
                text-2xl
                font-extrabold
                leading-[1.15]
                text-[#161616]
                sm:text-3xl
                md:text-4xl
                lg:text-[44px]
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
                sm:text-base
              "
            >
              {aboutData.description}
            </p>

            {/* ================= FEATURES ================= */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {aboutData.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5"
                >
                  <span
                    className="
                      flex
                      h-5
                      w-5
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
                      sm:text-sm
                    "
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* ================= BRANCHES ================= */}
            <div className="mt-6 pt-2">
              <h3
                className="
                  text-sm
                  font-bold
                  text-[#161616]
                  sm:text-base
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
                      sm:text-xs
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
                  px-6
                  py-3
                  text-xs
                  font-bold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#c91d20]
                  hover:gap-3
                  sm:text-sm
                  shadow-md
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