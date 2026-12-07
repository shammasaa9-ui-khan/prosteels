"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/home/header";
import Footer from "@/components/home/footer";
import ProsteelsChatbot from "@/components/home/chatbot";
import WhatsAppButton from "@/components/home/whatsAppButton";
import {
  getLaunchCompleted,
  getLaunchCompletedServer,
  subscribeLaunchState,
} from "@/lib/launchState";

interface ConditionalHeaderFooterProps {
  children: React.ReactNode;
}

export default function ConditionalHeaderFooter({ children }: ConditionalHeaderFooterProps) {
  const pathname = usePathname();
  const isLaunchCompleted = useSyncExternalStore(
    subscribeLaunchState,
    getLaunchCompleted,
    getLaunchCompletedServer
  );
  const isAdminRoute = pathname?.startsWith("/admin");
  const isLaunchRoute = pathname === "/launch" || pathname?.startsWith("/launch/");
  const isPendingHomeLaunch = pathname === "/" && !isLaunchCompleted;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  if (isAdminRoute || isLaunchRoute || isPendingHomeLaunch) {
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
