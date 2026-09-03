"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerData } from "@/Data/footer.data";

export default function Footer() {
  return (
    <footer className="relative bg-[#07090b] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-[1680px] px-6 pb-10 pt-12 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.3fr] lg:gap-8">

          {/* Logo */}
          <div className="flex items-start">
            <Link href="/" aria-label="Prosteels Home">
              <Image
                src="/images/Logo.png"
                alt="Prosteels"
                width={180}
                height={180}
                priority
                className="h-auto w-[150px] object-contain sm:w-[160px]"
              />
            </Link>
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

            {/* Phone */}
            <ContactItem
              icon={<Phone size={20} strokeWidth={1.6} />}
              value={footerData.contact.phone.value}
              href={footerData.contact.phone.href}
            />

            {/* Email */}
            <ContactItem
              icon={<Mail size={20} strokeWidth={1.6} />}
              value={footerData.contact.email.value}
              href={footerData.contact.email.href}
            />

            {/* Locations */}
            <div className="mb-5 flex gap-4">
              <div className="mt-1 shrink-0 text-[#2995f5]">
                <MapPin size={20} strokeWidth={1.6} />
              </div>

              <div className="space-y-1.5">
                {footerData.contact.locations.map((location) => (
                  <p
                    key={location}
                    className="text-[15px] font-medium text-white"
                  >
                    {location}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-[1680px] border-t border-[#24282d]" />

      {/* Bottom Footer */}
      <div className="mx-auto flex max-w-[1680px] flex-col items-center justify-between gap-5 px-6 py-5 sm:px-8 lg:flex-row lg:px-16">

        {/* Copyright */}
        <div className="text-center text-xs text-[#7890a9] lg:text-left">
          © 2026{" "}
          <span className="text-[#2196f3]">
            Prosteels
          </span>
          . All rights reserved.
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {footerData.socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#191d21] text-white transition-all duration-300 hover:bg-[#2196f3]"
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
          className="flex items-center gap-3 text-xs text-[#7890a9] transition-colors hover:text-white"
        >
          Back to top

          <ArrowUpRight
            size={18}
            className="text-[#2196f3]"
          />
        </button>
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
}: {
  title: string;
  items: {
    title: string;
    href: string;
  }[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-[13px] font-bold tracking-[2.5px] text-white">
        {title}
      </h3>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.title}>
            <Link
              href={item.href}
              className="text-[15px] text-[#86a4c6] transition-colors hover:text-[#2196f3]"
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