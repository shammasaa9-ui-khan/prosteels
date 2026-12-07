"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { markLaunchCompleted } from "@/lib/launchState";

export interface WebLongeProps {
  /** Target route to redirect to after the launch presentation finishes. */
  redirectTo?: string;
  /** Duration in milliseconds before automatically redirecting. Defaults to 6000ms (6 seconds). */
  durationMs?: number;
  /** Optional callback invoked immediately before redirecting. */
  onBeforeRedirect?: () => void;
}

interface CenterParticle {
  id: number;
  xVw: number;
  yVh: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  shape: "circle" | "diamond" | "pill";
  rotate: number;
}

interface BurstRay {
  id: number;
  angleDeg: number;
  lengthPx: number;
  color: string;
  delay: number;
}

interface SecondaryBurstCluster {
  id: string;
  originX: string;
  originY: string;
  delay: number;
  particles: {
    id: number;
    dxVw: number;
    dyVh: number;
    size: number;
    color: string;
    rotate: number;
    isRect: boolean;
  }[];
}

interface ConfettiRibbon {
  id: number;
  startX: number;
  endX: number;
  peakY: number;
  endY: number;
  width: number;
  height: number;
  color: string;
  rotateZ: number;
  rotateX: number;
  delay: number;
  duration: number;
}

const POP_COLORS = [
  "#ed1c24", // PROSTEELS red
  "#2196f3", // PROSTEELS blue
  "#f59e0b", // vibrant gold
  "#ec4899", // festive rose
  "#10b981", // emerald
  "#6366f1", // indigo
];

// Central radial starburst rays shooting outward as the announcement lands
const CENTER_BURST_RAYS: BurstRay[] = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  angleDeg: index * 22.5,
  lengthPx: 72 + (index % 3) * 34,
  color: POP_COLORS[index % POP_COLORS.length],
  delay: 0.68 + (index % 3) * 0.03,
}));

// Primary center explosion particles
const CENTER_PARTICLES: CenterParticle[] = Array.from({ length: 32 }, (_, index) => {
  const angle = (index / 32) * Math.PI * 2 + (index % 4) * 0.08;
  const radiusVw = 18 + ((index * 13) % 34);
  const radiusVh = 16 + ((index * 17) % 32);
  const shapes: Array<"circle" | "diamond" | "pill"> = ["diamond", "pill", "diamond"];
  return {
    id: index,
    xVw: Number((Math.cos(angle) * radiusVw).toFixed(2)),
    yVh: Number((Math.sin(angle) * radiusVh).toFixed(2)),
    size: 7 + (index % 4) * 3,
    color: POP_COLORS[index % POP_COLORS.length],
    delay: 0.7 + (index % 5) * 0.035,
    duration: 1.35 + (index % 4) * 0.25,
    shape: shapes[index % shapes.length],
    rotate: (index % 2 === 0 ? 1 : -1) * (160 + (index % 4) * 90),
  };
});

// Helper for deterministic multi-point cracker/popper bursts around the viewport
function createCluster(
  id: string,
  originX: string,
  originY: string,
  delay: number,
  seedOffset: number
): SecondaryBurstCluster {
  const particles = Array.from({ length: 14 }, (_, index) => {
    const angle = (index / 14) * Math.PI * 2 + seedOffset * 0.25;
    const distVw = 11 + ((index * 7 + seedOffset * 3) % 17);
    const distVh = 11 + ((index * 9 + seedOffset * 5) % 17);
    return {
      id: index,
      dxVw: Number((Math.cos(angle) * distVw).toFixed(2)),
      dyVh: Number((Math.sin(angle) * distVh).toFixed(2)),
      size: 6 + ((index + seedOffset) % 4) * 2.5,
      color: POP_COLORS[(index + seedOffset) % POP_COLORS.length],
      rotate: (index % 2 === 0 ? 1 : -1) * (180 + index * 25),
      isRect: index % 2 === 0,
    };
  });
  return { id, originX, originY, delay, particles };
}

// 4 explosive cracker bursts popping across the screen in staggered waves
const SECONDARY_BURSTS: SecondaryBurstCluster[] = [
  createCluster("burst-tl", "18%", "20%", 0.85, 1),
  createCluster("burst-tr", "82%", "20%", 1.1, 2),
  createCluster("burst-bl", "18%", "80%", 1.4, 3),
  createCluster("burst-br", "82%", "80%", 1.7, 4),
];

// Rich tumbling party-popper confetti ribbons across the white screen
const CONFETTI_RIBBONS: ConfettiRibbon[] = Array.from({ length: 44 }, (_, index) => {
  const startX = ((index * 23) % 88) - 44;
  const drift = ((index * 19) % 24) - 12;
  const wave = index < 24 ? 0 : 1.3;
  return {
    id: index,
    startX: Number((startX * 0.35).toFixed(2)),
    endX: Number((startX + drift).toFixed(2)),
    peakY: -18 - ((index * 11) % 24),
    endY: 42 + ((index * 17) % 20),
    width: index % 2 === 0 ? 8 : 6,
    height: index % 3 === 0 ? 18 : 12,
    color: POP_COLORS[index % POP_COLORS.length],
    rotateZ: (index % 2 === 0 ? 1 : -1) * (240 + (index % 5) * 90),
    rotateX: 200 + (index % 4) * 140,
    delay: wave + 0.72 + (index % 10) * 0.08,
    duration: 2.9 + (index % 5) * 0.35,
  };
});

export function WebLonge({
  redirectTo = "/",
  durationMs = 6000,
  onBeforeRedirect,
}: WebLongeProps) {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);
  const hasRedirectedRef = useRef(false);

  useEffect(() => {
    router.prefetch(redirectTo);

    const fadeLeadMs = Math.min(600, Math.floor(durationMs * 0.25));
    const exitStartMs = Math.max(0, durationMs - fadeLeadMs);

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, exitStartMs);

    const redirectTimer = window.setTimeout(() => {
      if (hasRedirectedRef.current) return;
      hasRedirectedRef.current = true;
      markLaunchCompleted();
      onBeforeRedirect?.();
      router.replace(redirectTo);
    }, durationMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [durationMs, onBeforeRedirect, redirectTo, router]);

  return (
    <motion.section
      aria-label="Our Website Officially Launched"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 1.02 : 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-8 text-zinc-950 select-none"
    >
      {/* Subtle Clean Radial Celebration Aura on White */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,28,36,0.06)_0%,rgba(33,150,243,0.04)_45%,transparent_75%)]" />

      {/* Center Impact Starburst Rays */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Bursting Rays Radiating from Center */}
        {CENTER_BURST_RAYS.map((ray) => (
          <div
            key={ray.id}
            style={{ transform: `rotate(${ray.angleDeg}deg)` }}
            className="absolute flex h-0 w-0 items-center justify-center"
          >
            <motion.span
              style={{
                height: ray.lengthPx,
                backgroundColor: ray.color,
              }}
              initial={{ y: -24, scaleY: 0, opacity: 0 }}
              animate={{
                y: [-24, -180, -270],
                scaleY: [0, 1, 0],
                opacity: [0, 0.95, 0],
              }}
              transition={{
                duration: 0.95,
                delay: ray.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block w-1.5 shrink-0 rounded-full origin-bottom"
            />
          </div>
        ))}
      </div>

      {/* Primary Center Explosion Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
        {CENTER_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            style={{
              width: particle.size,
              height: particle.shape === "pill" ? particle.size * 1.9 : particle.size,
              backgroundColor: particle.color,
            }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
            animate={{
              x: `${particle.xVw}vw`,
              y: `${particle.yVh}vh`,
              scale: [0, 1.35, 0.8, 0],
              opacity: [0, 1, 0.95, 0],
              rotate: [0, particle.rotate],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute rounded-[2px]"
          />
        ))}
      </div>

      {/* 6 Explosive Cracker / Popper Burst Clusters Across the Screen */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {SECONDARY_BURSTS.map((cluster) => (
          <div
            key={cluster.id}
            style={{ left: cluster.originX, top: cluster.originY }}
            className="absolute flex h-0 w-0 items-center justify-center"
          >
            {/* Cluster Exploding Confetti Shards & Streamers */}
            {cluster.particles.map((p) => (
              <motion.span
                key={p.id}
                style={{
                  width: p.isRect ? p.size * 0.85 : p.size,
                  height: p.isRect ? p.size * 1.9 : p.size,
                  backgroundColor: p.color,
                }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                animate={{
                  x: `${p.dxVw}vw`,
                  y: `${p.dyVh}vh`,
                  scale: [0, 1.45, 0.8, 0],
                  opacity: [0, 1, 0.95, 0],
                  rotate: [0, p.rotate],
                }}
                transition={{
                  duration: 1.35,
                  delay: cluster.delay + 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute rounded-[2px]"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Multi-Wave Falling & Tumbling Confetti Ribbons */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden">
        {CONFETTI_RIBBONS.map((piece) => (
          <motion.span
            key={piece.id}
            style={{
              width: piece.width,
              height: piece.height,
              backgroundColor: piece.color,
            }}
            initial={{
              x: "0vw",
              y: "0vh",
              scale: 0,
              opacity: 0,
              rotateZ: 0,
              rotateX: 0,
            }}
            animate={{
              x: ["0vw", `${piece.startX}vw`, `${piece.endX}vw`],
              y: ["0vh", `${piece.peakY}vh`, `${piece.endY}vh`],
              scale: [0, 1.1, 0.85],
              opacity: [0, 1, 0],
              rotateZ: [0, Math.round(piece.rotateZ * 0.45), piece.rotateZ],
              rotateX: [0, Math.round(piece.rotateX * 0.45), piece.rotateX],
            }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              times: [0, 0.24, 1],
              ease: "easeOut",
            }}
            className="absolute rounded-[2px]"
          />
        ))}
      </div>

      {/* Stationary Soft White Halo Behind Centerpiece for Smooth GPU Scrolling */}
      <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
        <div className="h-[340px] w-[90%] max-w-2xl rounded-full bg-white/85 blur-2xl" />
      </div>

      {/* Smooth Cinematic Top Drop-Down Centerpiece: Enlarged Logo + Brand Lockup + Announcement */}
      <motion.div
        initial={{ y: "-72vh", opacity: 0, scale: 0.96 }}
        animate={{ y: "0vh", opacity: 1, scale: 1 }}
        transition={{
          duration: 1.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-4 text-center will-change-transform transform-gpu"
      >
        {/* Enlarged Logo */}
        <motion.div
          initial={{ y: -24, scale: 0.9, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex items-center justify-center sm:mb-4 will-change-transform"
        >
          <Image
            src="/images/Logo.webp"
            alt="PROSTEELS"
            width={220}
            height={220}
            priority
            className="h-32 w-32 object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.12)] sm:h-44 sm:w-44 md:h-48 md:w-48 lg:h-52 lg:w-52"
          />
        </motion.div>

        {/* PROSTEELS Brand Text & Subtitle Under Logo */}
        <motion.div
          initial={{ opacity: 0, y: -26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex flex-col items-center sm:mb-7 will-change-transform"
        >
          <div className="text-3xl font-black uppercase leading-none tracking-[0.06em] text-zinc-950 sm:text-5xl md:text-[3.5rem]">
            PROSTEELS
          </div>
          <div className="mt-2 flex items-center justify-center gap-2 sm:mt-2.5 sm:gap-3.5">
            <span className="h-[2.5px] w-5 rounded-full bg-[#ed1c24] sm:w-9" />
            <span className="whitespace-nowrap text-[11px] font-semibold tracking-wide text-zinc-800 sm:text-base md:text-lg">
              Tubes &amp; Sheets | Building Materials
            </span>
            <span className="h-[2.5px] w-5 rounded-full bg-[#ed1c24] sm:w-9" />
          </div>
        </motion.div>

        {/* Silky Top-Down Glide Headline */}
        <motion.h1
          initial={{ opacity: 0, y: -36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.2] will-change-transform"
        >
          Our Website Officially Launched
        </motion.h1>
      </motion.div>
    </motion.section>
  );
}

export default WebLonge;
