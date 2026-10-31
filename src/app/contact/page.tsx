import type { Metadata } from "next";
import ContactPage from "@/components/contact/contact";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PROSTEELS Contact & Branch Locations | Malappuram, Kerala",
  description:
    "Contact PROSTEELS branches in Chattipparamba, Vengara, and Nelloli. Get directions, phone numbers, and WhatsApp inquiry for TMT steel bars, roofing sheets, and building materials.",
  alternates: {
    canonical: "https://PROSTEELS.in/contact",
  },
  openGraph: {
    title: "Contact PROSTEELS | 3 Distribution Branches in Malappuram",
    description:
      "Visit or contact PROSTEELS branches in Chattipparamba, Vengara, and Nelloli for structural steel and building materials.",
    url: "https://PROSTEELS.in/contact",
    siteName: "PROSTEELS",
    type: "website",
  },
};

export default function Page() {
  const branchesSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BuildingMaterialsStore",
      name: "PROSTEELS Chattipparamba Branch",
      url: "https://PROSTEELS.in/contact",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chattipparamba",
        addressRegion: "Malappuram, Kerala",
        addressCountry: "IN",
      },
      telephone: "+91 95440 03333",
    },
    {
      "@context": "https://schema.org",
      "@type": "BuildingMaterialsStore",
      name: "PROSTEELS Vengara Branch",
      url: "https://PROSTEELS.in/contact",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vengara",
        addressRegion: "Malappuram, Kerala",
        addressCountry: "IN",
      },
      telephone: "+91 95440 03333",
    },
    {
      "@context": "https://schema.org",
      "@type": "BuildingMaterialsStore",
      name: "PROSTEELS Nelloli Branch",
      url: "https://PROSTEELS.in/contact",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nelloli",
        addressRegion: "Malappuram, Kerala",
        addressCountry: "IN",
      },
      telephone: "+91 95440 03333",
    },
  ];

  return (
    <>
      <JsonLd data={branchesSchema} />
      <ContactPage />
    </>
  );
}
