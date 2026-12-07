import React from "react";
import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import HomeLaunchGate from "@/components/launch/HomeLaunchGate";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PROSTEELS | Building Materials & Steel Supplier, Malappuram",
  description:
    "PROSTEELS is Malappuram's leading building materials supplier and steel stockist. Buy TMT steel bars, roofing sheets, GI/GP pipes, GP sheets & MS structural steel with site delivery across Chattipparamba, Vengara, Nelloli & Malappuram.",
  alternates: {
    canonical: "https://PROSTEELS.in",
  },
  openGraph: {
    title: "Building Materials Supplier in Malappuram | PROSTEELS",
    description:
      "Premier supplier of TMT steel bars, roofing sheets, GI/GP pipes, and structural steel sections across Malappuram district.",
    url: "https://PROSTEELS.in",
    siteName: "PROSTEELS",
    images: [
      {
        url: "/images/Logo.webp",
        width: 1200,
        height: 630,
        alt: "PROSTEELS Building Materials & Steel Stockist Malappuram",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PROSTEELS",
    url: "https://PROSTEELS.in",
    logo: "https://PROSTEELS.in/images/Logo.webp",
    description:
      "PROSTEELS is a premier supplier of high-grade structural steel, TMT rebars, roofing sheets, GI/GP pipes, and building materials in Malappuram, Kerala.",
    sameAs: [],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "BuildingMaterialsStore",
    name: "PROSTEELS Building Materials & Structural Steel",
    image: "https://PROSTEELS.in/images/Logo.webp",
    url: "https://PROSTEELS.in",
    priceRange: "₹₹",
    description:
      "Leading stockist and distributor of TMT steel bars, roofing sheets, GI pipes, GP pipes, GP sheets, and MS structural steel with 3 branch locations across Malappuram.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malappuram",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: [
      "Malappuram",
      "Chattipparamba",
      "Vengara",
      "Nelloli",
      "Manjeri",
      "Tirur",
      "Perinthalmanna",
      "Kondotty",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Building Materials & Structural Steel Products",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "TMT Steel Rebars",
        },
        {
          "@type": "OfferCatalog",
          name: "Roofing Sheets",
        },
        {
          "@type": "OfferCatalog",
          name: "GI & GP Pipes",
        },
        {
          "@type": "OfferCatalog",
          name: "MS Angles & Steel Sections",
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What building materials does PROSTEELS supply in Malappuram?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PROSTEELS supplies TMT steel rebars, roofing sheets, GI pipes, GP pipes, GP sheets, MS structural angles, channels, cement, and related construction materials.",
        },
      },
      {
        "@type": "Question",
        name: "Where are PROSTEELS branch locations in Kerala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PROSTEELS operates 3 regional distribution branches in Chattipparamba, Vengara, and Nelloli across Malappuram district, offering direct site delivery.",
        },
      },
      {
        "@type": "Question",
        name: "How can I request a quote or price list for steel and roofing materials?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can submit an inquiry through our website quote form or connect directly with our branch sales teams via WhatsApp for real-time pricing.",
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={[organizationSchema, localBusinessSchema, faqSchema]} />
      <HomeLaunchGate>
        <HomePageClient />
      </HomeLaunchGate>
    </>
  );
}
