"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider, HeroBatikAccents, KawungEdgeBand } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setAutoPlay(false);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) >= 48) {
      setActiveIndex((prev) =>
        delta > 0
          ? (prev + 1) % HERO_SLIDES.length
          : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
      );
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#051814]"
    >
      {/* 4-Slide Smooth Auto Carousel Background */}
      <motion.div
        initial={{ opacity: 0.45, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: LUXURY_EASE }}
        className="absolute inset-0"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-out",
                active ? "z-[1] opacity-100" : "z-0 opacity-0"
              )}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                width={1024}
                height={683}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : undefined}
                className={cn(
                  "h-full w-full object-cover object-center brightness-[1.02] contrast-[1.04] transition-transform duration-[6500ms] ease-out",
                  active ? "scale-100" : "scale-[1.04]"
                )}
              />
            </div>
          );
        })}

        {/* Scrims calibrated for transparent header contrast & luminous center image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#051814]/55 via-transparent via-35% to-[#051814]/88"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(5,24,20,0.48)_100%)]"
        />

        {/* InJourney-inspired Symmetrical Batik Kawung Edge Accents directly over the hero media */}
        <HeroBatikAccents className="z-[3]" />
      </motion.div>

      {/* Top Spacer for fixed transparent navbar */}
      <div className="relative z-10 h-[74px] shrink-0" />

      {/* Minimal Editorial Lower-Center Hero Typography & Batik Divider */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-8 pt-16 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            id="hero-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-normal leading-[1.14] tracking-tight text-[#F0F0EF] drop-shadow-[0_2px_18px_rgba(5,24,20,0.65)] sm:text-5xl lg:text-6xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.12, ease: LUXURY_EASE }}
              className="block"
            >
              Reimagining Indonesia&apos;s Heritage
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-1 block text-[#DFC378]"
            >
              Memories That Last a Lifetime.
            </motion.span>
          </h1>

          {/* Batik Kawung Divider beneath title */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.65 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.36, ease: LUXURY_EASE }}
            className="mx-auto mt-6 max-w-xs sm:max-w-sm"
          >
            <DoubleGoldDivider />
          </motion.div>
        </div>

        {/* Clean Architectural 0px Carousel Controls & Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: LUXURY_EASE }}
          className="mt-8 flex items-center justify-between gap-4 border-t border-[#C5A24E]/25 pt-4 sm:mt-10"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#DFC378] tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
            <span className="ml-3 hidden text-[#F0F0EF]/80 sm:inline">
              {HERO_SLIDES[activeIndex].label}
            </span>
          </span>

          <div
            role="tablist"
            aria-label="Hero showcase slides"
            className="flex flex-1 items-center justify-center gap-2 sm:max-w-xs"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex h-8 flex-1 items-center rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
                >
                  <span
                    className={cn(
                      "block h-[2px] w-full rounded-none transition-colors duration-300",
                      isCurrent
                        ? "bg-[#DFC378]"
                        : "bg-[#F0F0EF]/30 group-hover:bg-[#C5A24E]/70"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? "Pause hero carousel" : "Play hero carousel"}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-none border border-[#C5A24E]/45 bg-[#051814]/50 text-[#DFC378] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#103B32] cursor-pointer"
          >
            {autoPlay ? (
              <Pause className="size-3.5" aria-hidden="true" />
            ) : (
              <Play className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </motion.div>
      </div>

      <KawungEdgeBand edge="bottom" density="dense" height={54} className="relative z-10" />
    </section>
  );
}
