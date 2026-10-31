
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import ConditionalHeaderFooter from "@/components/layout/ConditionalHeaderFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prosteels.in"),
  title: {
    default: "PROSTEELS | Building Materials & Steel Supplier, Malappuram",
    template: "%s | PROSTEELS",
  },
  description:
    "PROSTEELS is a premier building materials supplier and steel stockist in Malappuram, Kerala. We supply TMT steel bars, roofing sheets, GI/GP pipes, GP sheets, and MS structural steel with site delivery across Chattipparamba, Vengara, Nelloli & nearby regions.",
  keywords: [
    "Building Materials Supplier in Malappuram",
    "TMT Steel Bars Malappuram",
    "Roofing Sheets Supplier Malappuram",
    "GI Pipes Malappuram",
    "MS Steel Products Malappuram",
    "Steel Dealers Kerala",
    "PROSTEELS Chattipparamba",
    "PROSTEELS Vengara",
    "PROSTEELS Nelloli",
  ],
  authors: [{ name: "PROSTEELS" }],
  creator: "PROSTEELS",
  publisher: "PROSTEELS",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PROSTEELS | Premium Building Materials & Structural Steel Supplier in Malappuram",
    description:
      "Leading supplier of TMT steel bars, roofing sheets, GI/GP pipes, and MS structural steel sections in Malappuram, Kerala. Fast site delivery from 3 regional branches.",
    url: "https://PROSTEELS.in",
    siteName: "PROSTEELS",
    images: [
      {
        url: "/images/Logo.webp",
        width: 1200,
        height: 630,
        alt: "PROSTEELS Building Materials & Steel Solutions Malappuram",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PROSTEELS | Building Materials & Steel Supplier Malappuram",
    description:
      "TMT steel bars, roofing sheets, GI pipes & structural steel stockist in Malappuram, Kerala.",
    images: ["/images/Logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/Logo.webp",
    shortcut: "/images/Logo.webp",
    apple: "/images/Logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-white antialiased">
        <ConditionalHeaderFooter>{children}</ConditionalHeaderFooter>
      </body>
    </html>
  );
}


