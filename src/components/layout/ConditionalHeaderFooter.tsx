"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/home/header";
import Footer from "@/components/home/footer";
import ProsteelsChatbot from "@/components/home/chatbot";
import WhatsAppButton from "@/components/home/whatsAppButton";

interface ConditionalHeaderFooterProps {
  children: React.ReactNode;
}

export default function ConditionalHeaderFooter({ children }: ConditionalHeaderFooterProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  if (isAdminRoute) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <ProsteelsChatbot />
      <WhatsAppButton />
    </>
  );
}
