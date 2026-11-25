"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Pause, Play } from "lucide-react";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

const HERO_PILLARS = [
  { label: "Java Corridors", detail: "Northern & Southern Scenic Routes" },
  { label: "Three Private Tiers", detail: "Compact · Advance · Signature" },
  { label: "VVIP Rail Sanctuary", detail: "Private Charters & Curated Voyages" },
];

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
      setPaused(true);
    }
  }, []);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#092620]"
    >
      {/* Full-bleed Framer Campaign Hero Video, luminous & clear with targeted left scrim for text contrast */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-corridor.webp"
          aria-label="The Nusantara Explorer VVIP luxury train journey film"
          className="h-full w-full object-cover object-center brightness-[1.06] contrast-[1.04]"
        >
          <source src="/videos/hero-web.mp4" type="video/mp4" />
        </video>
        {/* Targeted left-side scrim so the video stays bright across center & right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051814]/82 via-[#092620]/45 via-50% to-transparent"
        />
        {/* Subtle bottom-edge & top-nav scrim for clean legibility without darkening the scene */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051814]/80 via-transparent via-35% to-[#051814]/45"
        />
      </div>

      {/* Spacer for fixed header */}
      <div className="relative z-10 h-[72px] shrink-0" />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-block max-w-full">
            <img
              src="/brand/wordmark-stacked-gold.png"
              alt="The Nusantara Explorer"
              width={420}
              height={164}
              className="h-auto w-48 max-w-full object-contain drop-shadow-sm sm:w-64 md:w-72"
            />
          </div>

          <DoubleGoldDivider className="mb-6 max-w-xs sm:max-w-sm" />

          <h1
            id="hero-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-normal leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-5xl lg:text-6xl"
          >
            An Extraordinary Journey Through Indonesia
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F0F0EF]/95 sm:text-base">
            Quiet luxury rooted in Nusantara heritage.{" "}
            <span className="italic text-[#DFC378]">
              An intimate VVIP sanctuary on rails, crafted by PT Kereta Api Indonesia.
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#C5A24E] px-5 py-3 text-sm font-semibold tracking-wide text-[#051814] transition-colors duration-200 hover:bg-[#DFC378] sm:px-7"
            >
              Explore the Train
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#cabins"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#C5A24E]/80 bg-[#051814]/45 px-5 py-3 text-sm font-medium tracking-wide text-[#F0F0EF] backdrop-blur-xs transition-colors duration-200 hover:border-[#C5A24E] hover:bg-[#103B32]/80 sm:px-7"
            >
              View Cabins
            </a>
          </div>
        </motion.div>

        {/* Clean borderless editorial summary bar */}
        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-[#C5A24E]/40 pt-6 sm:flex-row sm:items-end lg:mt-14">
          <div className="grid flex-1 gap-5 sm:grid-cols-3">
            {HERO_PILLARS.map((item) => (
              <div key={item.label} className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#DFC378]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-[#F0F0EF]">{item.detail}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? "Play background film" : "Pause background film"}
            className="inline-flex size-10 shrink-0 items-center justify-center self-start rounded-full border border-[#C5A24E]/55 bg-[#051814]/60 text-[#DFC378] backdrop-blur-xs transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#103B32] sm:self-end cursor-pointer"
          >
            {paused ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <KawungEdgeBand edge="bottom" density="dense" height={58} className="relative z-10" />
    </section>
  );
}
