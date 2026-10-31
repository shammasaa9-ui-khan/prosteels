// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
// import { footerData } from "@/Data/footer.data";

// export default function Footer() {
//   return (
//     <footer className="relative bg-[#07090b] text-white">
//       {/* =====================================================
//           MOBILE FOOTER
//       ====================================================== */}
//       <div className="block px-5 pb-5 pt-7 lg:hidden">

//         {/* Logo */}
//         <div className="mb-8">
//           <Link href="/" aria-label="Prosteels Home">
//             <Image
//               src="/images/Logo.webp"
//               alt="Prosteels"
//               width={180}
//               height={180}
//               priority
//               className="h-auto w-[58px] object-contain"
//             />
//           </Link>
//         </div>

//         {/* Products + Company */}
//         <div className="grid grid-cols-2 gap-7">
//           <FooterColumn
//             title="PRODUCTS"
//             items={footerData.products}
//             mobile
//           />

//           <FooterColumn
//             title="COMPANY"
//             items={footerData.company}
//             mobile
//           />
//         </div>

//         {/* Support + Contact */}
//         <div className="mt-7 grid grid-cols-2 gap-7">

//           {/* Support */}
//           <FooterColumn
//             title="SUPPORT"
//             items={footerData.support}
//             mobile
//           />

//           {/* Contact */}
//           <div>
//             <div className="space-y-3.5">

//               {/* Phone */}
//               <a
//                 href={footerData.contact.phone.href}
//                 className="
//                   flex
//                   items-center
//                   gap-3
//                   text-[13px]
//                   leading-5
//                   text-white
//                 "
//               >
//                 <Phone
//                   size={17}
//                   strokeWidth={1.5}
//                   className="shrink-0 text-[#2196f3]"
//                 />

//                 <span className="whitespace-nowrap">
//                   {footerData.contact.phone.value}
//                 </span>
//               </a>

//               {/* Email */}
//               <a
//                 href={footerData.contact.email.href}
//                 className="
//                   flex
//                   items-center
//                   gap-3
//                   text-[13px]
//                   leading-5
//                   text-white
//                 "
//               >
//                 <Mail
//                   size={17}
//                   strokeWidth={1.5}
//                   className="shrink-0 text-[#2196f3]"
//                 />

//                 <span className="whitespace-nowrap">
//                   {footerData.contact.email.value}
//                 </span>
//               </a>

//               {/* Branches */}
//               <div className="space-y-2 text-[13px] leading-5 text-white">
//                 <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#2196f3]">
//                   Branches:
//                 </p>

//                 {footerData.contact.branches.map((branch) => (
//                   <a
//                     key={branch.name}
//                     href={branch.map_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-2 text-white transition-colors hover:text-[#2196f3] hover:underline"
//                   >
//                     <MapPin
//                       size={14}
//                       strokeWidth={1.5}
//                       className="shrink-0 text-[#2196f3]"
//                     />

//                     <span>{branch.name}</span>
//                   </a>
//                 ))}
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* Social Links */}
//         <div className="mt-7 flex justify-center">
//           <div className="flex items-center gap-2.5">
//             {footerData.socialLinks.map((social) => {
//               const Icon = social.icon;

//               return (
//                 <a
//                   key={social.label}
//                   href={social.href}
//                   aria-label={social.label}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="
//                     flex
//                     h-7
//                     w-7
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-white
//                     text-[#07090b]
//                     transition-all
//                     duration-300
//                     hover:bg-[#2196f3]
//                     hover:text-white
//                   "
//                 >
//                   <Icon size={11} />
//                 </a>
//               );
//             })}
//           </div>
//         </div>

//         {/* =====================================================
//             MOBILE BOTTOM FOOTER
//         ====================================================== */}
//         <div className="mt-6 border-t border-[#24282d] pt-4">
//           <div className="flex items-center justify-between gap-4">

//             {/* Copyright */}
//             <p className="text-[11px] leading-5 text-[#7890a9]">
//               © 2026{" "}
//               <span className="text-[#2196f3]">
//                 Prosteels
//               </span>
//               . All rights reserved.
//             </p>

//             {/* Terms / Privacy / Cookies */}
//             <div className="flex shrink-0 items-center gap-3">

//               <Link
//                 href="/terms"
//                 className="
//                   text-[10px]
//                   font-medium
//                   uppercase
//                   tracking-wide
//                   text-[#8b96a3]
//                   transition-colors
//                   hover:text-white
//                 "
//               >
//                 Terms
//               </Link>

//               <Link
//                 href="/privacy"
//                 className="
//                   text-[10px]
//                   font-medium
//                   uppercase
//                   tracking-wide
//                   text-[#8b96a3]
//                   transition-colors
//                   hover:text-white
//                 "
//               >
//                 Privacy
//               </Link>

//               <Link
//                 href="/cookies"
//                 className="
//                   text-[10px]
//                   font-medium
//                   uppercase
//                   tracking-wide
//                   text-[#8b96a3]
//                   transition-colors
//                   hover:text-white
//                 "
//               >
//                 Cookies
//               </Link>

//             </div>
//           </div>
//         </div>
//       </div>

//       {/* =====================================================
//           DESKTOP FOOTER
//       ====================================================== */}
//       <div className="hidden lg:block">

//         {/* Main Footer */}
//         <div className="mx-auto max-w-[1680px] px-6 pb-10 pt-12 sm:px-8 lg:px-16">
//           <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.3fr] lg:gap-8">

//             {/* Logo */}
//             <div className="flex items-start">
//               <Link href="/" aria-label="Prosteels Home">
//                 <Image
//                   src="/images/Logo.webp"
//                   alt="Prosteels"
//                   width={180}
//                   height={180}
//                   priority
//                   className="h-auto w-[150px] object-contain sm:w-[160px]"
//                 />
//               </Link>
//             </div>

//             {/* Products */}
//             <FooterColumn
//               title="PRODUCTS"
//               items={footerData.products}
//             />

//             {/* Company */}
//             <FooterColumn
//               title="COMPANY"
//               items={footerData.company}
//             />

//             {/* Support */}
//             <FooterColumn
//               title="SUPPORT"
//               items={footerData.support}
//             />

//             {/* Contact */}
//             <div className="border-t border-[#24282d] pt-8 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">

//               <ContactItem
//                 icon={<Phone size={20} strokeWidth={1.6} />}
//                 value={footerData.contact.phone.value}
//                 href={footerData.contact.phone.href}
//               />

//               <ContactItem
//                 icon={<Mail size={20} strokeWidth={1.6} />}
//                 value={footerData.contact.email.value}
//                 href={footerData.contact.email.href}
//               />

//               {/* Branches */}
//               <div className="mb-5 space-y-2">
//                 <p className="mb-1.5 text-[12px] font-bold uppercase tracking-wider text-[#2196f3]">
//                   Branches:
//                 </p>

//                 {footerData.contact.branches.map((branch) => (
//                   <a
//                     key={branch.name}
//                     href={branch.map_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-2.5 text-[15px] font-medium text-white transition-colors hover:text-[#2196f3] hover:underline"
//                   >
//                     <MapPin
//                       size={18}
//                       strokeWidth={1.6}
//                       className="shrink-0 text-[#2995f5]"
//                     />

//                     <span>{branch.name}</span>
//                   </a>
//                 ))}
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="mx-auto max-w-[1680px] border-t border-[#24282d]" />

//         {/* =====================================================
//             DESKTOP BOTTOM FOOTER
//         ====================================================== */}
//         <div className="mx-auto flex max-w-[1680px] flex-col items-center justify-between gap-5 px-6 py-5 sm:px-8 lg:flex-row lg:px-16">

//           {/* Copyright */}
//           <div className="text-center text-xs text-[#7890a9] lg:text-left">
//             © 2026{" "}
//             <span className="text-[#2196f3]">
//               Prosteels
//             </span>
//             . All rights reserved.
//           </div>

//           {/* Social Links */}
//           <div className="flex items-center gap-3">
//             {footerData.socialLinks.map((social) => {
//               const Icon = social.icon;

//               return (
//                 <a
//                   key={social.label}
//                   href={social.href}
//                   aria-label={social.label}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="
//                     flex
//                     h-9
//                     w-9
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-[#191d21]
//                     text-white
//                     transition-all
//                     duration-300
//                     hover:bg-[#2196f3]
//                   "
//                 >
//                   <Icon size={14} />
//                 </a>
//               );
//             })}
//           </div>

//           {/* Back To Top */}
//           <button
//             type="button"
//             onClick={() =>
//               window.scrollTo({
//                 top: 0,
//                 behavior: "smooth",
//               })
//             }
//             className="
//               flex
//               items-center
//               gap-3
//               text-xs
//               text-[#7890a9]
//               transition-colors
//               hover:text-white
//             "
//           >
//             Back to top

//             <ArrowUpRight
//               size={18}
//               className="text-[#2196f3]"
//             />
//           </button>

//         </div>
//       </div>
//     </footer>
//   );
// }

// /* -------------------------------- */
// /* Footer Column */
// /* -------------------------------- */

// function FooterColumn({
//   title,
//   items,
//   mobile = false,
// }: {
//   title: string;
//   items: {
//     title: string;
//     href: string;
//   }[];
//   mobile?: boolean;
// }) {
//   return (
//     <div>
//       <h3
//         className={
//           mobile
//             ? "mb-3.5 text-[11px] font-bold tracking-[1.5px] text-white"
//             : "mb-5 text-[13px] font-bold tracking-[2.5px] text-white"
//         }
//       >
//         {title}
//       </h3>

//       <ul className={mobile ? "space-y-2" : "space-y-3"}>
//         {items.map((item) => (
//           <li key={item.title}>
//             <Link
//               href={item.href}
//               className={
//                 mobile
//                   ? "text-[13px] leading-5 text-[#89909a] transition-colors hover:text-[#2196f3]"
//                   : "text-[15px] text-[#86a4c6] transition-colors hover:text-[#2196f3]"
//               }
//             >
//               {item.title}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// /* -------------------------------- */
// /* Contact Item */
// /* -------------------------------- */

// function ContactItem({
//   icon,
//   value,
//   href,
// }: {
//   icon: React.ReactNode;
//   value: string;
//   href?: string;
// }) {
//   const content = (
//     <p className="text-[15px] font-medium text-white">
//       {value}
//     </p>
//   );

//   return (
//     <div className="mb-5 flex gap-4">
//       <div className="mt-1 shrink-0 text-[#2995f5]">
//         {icon}
//       </div>

//       <div>
//         {href ? (
//           <a
//             href={href}
//             className="transition-opacity hover:opacity-80"
//           >
//             {content}
//           </a>
//         ) : (
//           content
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerData } from "@/Data/footer.data";

export default function Footer() {
  return (
    <footer className="relative bg-[#07090b] text-white">
      {/* =====================================================
          MOBILE FOOTER
      ====================================================== */}
      <div className="block px-5 pb-5 pt-7 lg:hidden">

        {/* Logo */}
        <div className="mb-8">
          <Link href="/" aria-label="Prosteels Home">
            <Image
              src="/images/Logo.webp"
              alt="Prosteels"
              width={180}
              height={180}
              priority
              className="h-auto w-[58px] object-contain"
            />
          </Link>
          <p className="mt-3.5 max-w-sm text-[13px] leading-relaxed text-[#89909a]">
            Building Kerala with strength and trust. PROSTEELS delivers premium-grade steel, roofing sheets, and structural solutions for durable construction.
          </p>
        </div>

        {/* Products + Company */}
        <div className="grid grid-cols-2 gap-7">
          <FooterColumn
            title="PRODUCTS"
            items={footerData.products}
            mobile
          />

          <FooterColumn
            title="COMPANY"
            items={footerData.company}
            mobile
          />
        </div>

        {/* Support + Contact */}
        <div className="mt-7 grid grid-cols-2 gap-7">

          {/* Support */}
          <FooterColumn
            title="SUPPORT"
            items={footerData.support}
            mobile
          />

          {/* Contact */}
          <div>
            <div className="space-y-3.5">

              {/* Phone */}
              <a
                href={footerData.contact.phone.href}
                className="
                  flex
                  items-center
                  gap-3
                  text-[13px]
                  leading-5
                  text-white
                "
              >
                <Phone
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#2196f3]"
                />

                <span className="break-all">
                  {footerData.contact.phone.value}
                </span>
              </a>

              {/* Email */}
              <a
                href={footerData.contact.email.href}
                className="
                  flex
                  items-center
                  gap-3
                  text-[13px]
                  leading-5
                  text-white
                "
              >
                <Mail
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#2196f3]"
                />

                <span className="break-all">
                  {footerData.contact.email.value}
                </span>
              </a>

              {/* Branches */}
              <div className="space-y-2 text-[13px] leading-5 text-white">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#2196f3]">
                  Branches:
                </p>

                {footerData.contact.branches.map((branch) => (
                  <a
                    key={branch.name}
                    href={branch.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      items-start
                      gap-2
                      text-white
                      transition-colors
                      hover:text-[#2196f3]
                      hover:underline
                    "
                  >
                    <MapPin
                      size={14}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[#2196f3]"
                    />

                    <span>{branch.name}</span>
                  </a>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-7 flex justify-center">
          <div className="flex items-center gap-2.5">
            {footerData.socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-[#07090b]
                    transition-all
                    duration-300
                    hover:bg-[#2196f3]
                    hover:text-white
                  "
                >
                  <Icon size={11} />
                </a>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            MOBILE BOTTOM FOOTER
            NO BOX
        ====================================================== */}
        <div className="mt-6 border-t border-[#24282d] pt-4">
          <div className="flex flex-col items-center gap-3">

            {/* Copyright */}
            <p className="text-center text-[11px] leading-5 text-[#7890a9]">
              © 2026{" "}
              <span className="text-[#2196f3]">
                Prosteels
              </span>
              . All rights reserved.
            </p>

            {/* Terms / Privacy / Cookies */}
            <div className="flex items-center gap-4">

              {/* Terms */}
              <Link
                href="/terms"
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-wide
                  text-[#8b96a3]
                  transition-colors
                  hover:text-white
                "
              >
                Terms
              </Link>

              {/* Divider */}
              <span className="h-3 w-px bg-[#30353b]" />

              {/* Privacy */}
              <Link
                href="/privacy"
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-wide
                  text-[#8b96a3]
                  transition-colors
                  hover:text-white
                "
              >
                Privacy
              </Link>

              {/* Divider */}
              <span className="h-3 w-px bg-[#30353b]" />

              {/* Cookies */}
              <Link
                href="/cookies"
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-wide
                  text-[#8b96a3]
                  transition-colors
                  hover:text-white
                "
              >
                Cookies
              </Link>

            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          DESKTOP FOOTER
          UNCHANGED
      ====================================================== */}
      <div className="hidden lg:block">

        {/* Main Footer */}
        <div className="mx-auto max-w-[1680px] px-6 pb-10 pt-12 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.3fr] lg:gap-8">

            {/* Logo */}
            <div className="flex flex-col items-start pr-4">
              <Link href="/" aria-label="Prosteels Home">
                <Image
                  src="/images/Logo.webp"
                  alt="Prosteels"
                  width={180}
                  height={180}
                  priority
                  className="h-auto w-[150px] object-contain sm:w-[160px]"
                />
              </Link>
              <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-[#86a4c6]">
                Building Kerala with strength and trust. PROSTEELS delivers premium-grade steel, roofing sheets, and structural solutions engineered for durable construction.
              </p>
            </div>

            {/* Products */}
            <FooterColumn
              title="PRODUCTS"
              items={footerData.products}
            />

            {/* Company */}
            <FooterColumn
              title="COMPANY"
              items={footerData.company}
            />

            {/* Support */}
            <FooterColumn
              title="SUPPORT"
              items={footerData.support}
            />

            {/* Contact */}
            <div className="border-t border-[#24282d] pt-8 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">

              <ContactItem
                icon={<Phone size={20} strokeWidth={1.6} />}
                value={footerData.contact.phone.value}
                href={footerData.contact.phone.href}
              />

              <ContactItem
                icon={<Mail size={20} strokeWidth={1.6} />}
                value={footerData.contact.email.value}
                href={footerData.contact.email.href}
              />

              {/* Branches */}
              <div className="mb-5 space-y-2">
                <p className="mb-1.5 text-[12px] font-bold uppercase tracking-wider text-[#2196f3]">
                  Branches:
                </p>

                {footerData.contact.branches.map((branch) => (
                  <a
                    key={branch.name}
                    href={branch.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      items-center
                      gap-2.5
                      text-[15px]
                      font-medium
                      text-white
                      transition-colors
                      hover:text-[#2196f3]
                      hover:underline
                    "
                  >
                    <MapPin
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-[#2995f5]"
                    />

                    <span>{branch.name}</span>
                  </a>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-auto max-w-[1680px] border-t border-[#24282d]" />

        {/* =====================================================
            DESKTOP BOTTOM FOOTER
        ====================================================== */}
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-5 px-6 py-5 sm:px-8 lg:grid-cols-3 lg:px-16">

          {/* Copyright */}
          <div className="text-center text-xs text-[#7890a9] lg:text-left justify-self-center lg:justify-self-start">
            © 2026{" "}
            <span className="text-[#2196f3]">
              Prosteels
            </span>
            . All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 justify-self-center">
            {footerData.socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-[#191d21]
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#2196f3]
                  "
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>

          {/* Back To Top */}
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
              flex
              items-center
              gap-3
              text-xs
              text-[#7890a9]
              transition-colors
              hover:text-white
              justify-self-center
              lg:justify-self-end
            "
          >
            Back to top

            <ArrowUpRight
              size={18}
              className="text-[#2196f3]"
            />
          </button>

        </div>
      </div>
    </footer>
  );
}

/* -------------------------------- */
/* Footer Column */
/* -------------------------------- */

function FooterColumn({
  title,
  items,
  mobile = false,
}: {
  title: string;
  items: {
    title: string;
    href: string;
  }[];
  mobile?: boolean;
}) {
  return (
    <div>
      <h3
        className={
          mobile
            ? "mb-3.5 text-[11px] font-bold tracking-[1.5px] text-white"
            : "mb-5 text-[13px] font-bold tracking-[2.5px] text-white"
        }
      >
        {title}
      </h3>

      <ul className={mobile ? "space-y-2" : "space-y-3"}>
        {items.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              className={
                mobile
                  ? "text-[13px] leading-5 text-[#89909a] transition-colors hover:text-[#2196f3]"
                  : "text-[15px] text-[#86a4c6] transition-colors hover:text-[#2196f3]"
              }
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------- */
/* Contact Item */
/* -------------------------------- */

function ContactItem({
  icon,
  value,
  href,
}: {
  icon: React.ReactNode;
  value: string;
  href?: string;
}) {
  const content = (
    <p className="text-[15px] font-medium text-white">
      {value}
    </p>
  );

  return (
    <div className="mb-5 flex gap-4">
      <div className="mt-1 shrink-0 text-[#2995f5]">
        {icon}
      </div>

      <div>
        {href ? (
          <a
            href={href}
            className="transition-opacity hover:opacity-80"
          >
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    </div>
  );
}