"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  getLaunchCompleted,
  getLaunchCompletedServer,
  subscribeLaunchState,
} from "@/lib/launchState";

interface HomeLaunchGateProps {
  children: React.ReactNode;
}

export default function HomeLaunchGate({ children }: HomeLaunchGateProps) {
  const router = useRouter();
  const hasTriggeredRef = useRef(false);
  const isLaunchCompleted = useSyncExternalStore(
    subscribeLaunchState,
    getLaunchCompleted,
    getLaunchCompletedServer
  );

  useEffect(() => {
    if (!isLaunchCompleted && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      router.replace("/launch/");
    }
  }, [isLaunchCompleted, router]);

  if (!isLaunchCompleted) {
    return (
      <div
        className="fixed inset-0 z-50 bg-white"
        aria-hidden="true"
      />
    );
  }

  return <>{children}</>;
}

