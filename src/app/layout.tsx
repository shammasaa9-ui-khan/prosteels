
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
  title: "Prosteels",
  description:
    "Prosteels - Premium Steel and Building Material Solutions",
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

