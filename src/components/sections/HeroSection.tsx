"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { HERO_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider, HeroBatikAccents } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, reducedMotion, isPaused]);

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
      {/* Clear, luminous 4-slide auto carousel photography */}
      <motion.div
        initial={{ opacity: 0.4, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.35, ease: LUXURY_EASE }}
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
                  "h-full w-full object-cover object-center brightness-[1.03] contrast-[1.04] transition-transform duration-[6500ms] ease-out",
                  active ? "scale-100" : "scale-[1.04]"
                )}
              />
            </div>
          );
        })}

        {/* Targeted light top-nav fade + clean bottom gradient under title/loading tracks so mid-photo stays crystal clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#051814]/45 via-transparent via-28% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#051814]/88 via-[#051814]/25 via-32% to-transparent"
        />

        {/* InJourney-inspired Symmetrical Batik Kawung Edge Accents */}
        <HeroBatikAccents className="z-[3]" />
      </motion.div>

      {/* Top Spacer for fixed transparent navbar */}
      <div className="relative z-10 h-[78px] shrink-0" />

      {/* Pertamina-inspired Bottom Editorial Anchor: Title + Batik Divider directly above Animated Progress Bars */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-8 pt-16 sm:px-6 sm:pb-12 lg:px-8">
        <div className="max-w-4xl">
          <h1
            id="hero-heading"
            className="text-3xl leading-[1.15] tracking-tight text-[#F0F0EF] drop-shadow-[0_2px_18px_rgba(5,24,20,0.65)] sm:text-5xl lg:text-6xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
              className="block"
            >
              <span className="font-[family-name:var(--font-sans)] font-light">
                Reimagining{" "}
              </span>
              <span className="font-[family-name:var(--font-display)] font-normal">
                Indonesia&rsquo;s Heritage
              </span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.36, ease: LUXURY_EASE }}
              className="mt-1.5 block"
            >
              <span className="font-[family-name:var(--font-sans)] font-light text-[#F0F0EF]/95">
                Memories That{" "}
              </span>
              <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
                Last a Lifetime.
              </span>
            </motion.span>
          </h1>

          {/* Batik Kawung Divider beneath title */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: LUXURY_EASE }}
            className="mt-5 max-w-xs origin-left sm:max-w-sm"
          >
            <DoubleGoldDivider />
          </motion.div>
        </div>

        {/* Animated Pertamina-style Horizontal Loading Lines (no 04/04 count, no pause/play button) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.62, ease: LUXURY_EASE }}
          role="tablist"
          aria-label="Hero showcase slides"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="mt-8 grid grid-cols-4 gap-2.5 sm:mt-10 sm:gap-5"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                onClick={() => setActiveIndex(idx)}
                className="group flex min-h-10 flex-col justify-center gap-2 py-2 text-left rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
              >
                <span className="block h-[2px] w-full overflow-hidden rounded-none bg-[#F0F0EF]/28">
                  {isCurrent && !reducedMotion && !isPaused ? (
                    <motion.span
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SLIDE_INTERVAL_MS / 1000,
                        ease: "linear",
                      }}
                      className="block h-full w-full origin-left bg-[#DFC378]"
                    />
                  ) : (
                    <span
                      className={cn(
                        "block h-full w-full transition-colors duration-300",
                        isCurrent || isPast
                          ? "bg-[#DFC378]"
                          : "bg-transparent group-hover:bg-[#C5A24E]/55"
                      )}
                    />
                  )}
                </span>
                <span
                  className={cn(
                    "hidden truncate text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:block",
                    isCurrent
                      ? "text-[#DFC378]"
                      : "text-[#F0F0EF]/55 group-hover:text-[#F0F0EF]/85"
                  )}
                >
                  {slide.label}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
