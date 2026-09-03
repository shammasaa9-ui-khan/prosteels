import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/home/header";
import ProsteelsChatbot from "@/components/home/chatbot";
import WhatsAppButton from "@/components/home/whatsAppButton";
// import WhatsAppButton from "@/components/home/WhatsAppButton";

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
  description: "Prosteels - Steel Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen">

        {/* Navbar */}
        <Navbar />

        {/* Website Pages */}
        {children}

        {/* Chatbot */}
        <ProsteelsChatbot />

        {/* WhatsApp */}
        <WhatsAppButton />

      </body>
    </html>
  );
}