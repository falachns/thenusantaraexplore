"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Bath, BedDouble, Tv, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";

interface CabinsSectionProps {
  onSelectCabin?: (cabinName: string) => void;
}

/**
 * Scroll-Driven Full-Screen Width Vertical Stack (Compact -> Advance -> Signature):
 * - Starts with Compact Class expanded on entering viewport; smoothly switches sequentially
 *   to Advance Class and Signature Class as the visitor scrolls down the sticky runway.
 * - Zero layout jump: outer sticky container preserves locked viewport stage height while inner flexGrow shifts.
 * - Collapsed state: displays strictly the Suite Title.
 * - Expanded state: Title on Left; vertically top-to-bottom stacked <dl> specs aligned Right.
 */
export function CabinsSection(_props: CabinsSectionProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start 78px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.67 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToTier = (idx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top - 78;
    const scrollableDistance = Math.max(
      0,
      el.offsetHeight - (window.innerHeight - 78)
    );
    const targetProgress = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92;
    window.scrollTo({
      top: runwayTop + scrollableDistance * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="cabins"
      aria-labelledby="cabins-heading"
      className="bg-[#103B32] pt-20 pb-0 text-[#F0F0EF] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="max-w-2xl">
          <h2
            id="cabins-heading"
            className="text-balance text-3xl font-light leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
          >
            <span className="font-[family-name:var(--font-sans)] font-light">
              Three Private Suites,{" "}
            </span>
            <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
              One Rolling Residence
            </span>
          </h2>
        </LuxuryReveal>
      </div>

      {/* Scroll Runway for Smooth Sequenced Auto-Switching */}
      <div
        ref={runwayRef}
        className="relative mt-10 h-[210dvh] w-full sm:mt-12 sm:h-[225dvh] lg:mt-14"
      >
        <div className="sticky top-[78px] flex h-[calc(100dvh-78px)] min-h-[600px] max-h-[820px] w-full flex-col overflow-hidden border-y border-[#C5A24E]/25 bg-[#051814] sm:min-h-[640px]">
          {CABIN_CLASSES.map((cabin: CabinClass, idx: number) => {
            const isOpen = idx === activeIndex;
            const iconSpecs = [
              { icon: Users, label: "Capacity", value: cabin.specs.capacity },
              { icon: BedDouble, label: "Sleeping", value: cabin.specs.bedConfig },
              { icon: Bath, label: "Washroom", value: cabin.specs.bathroom },
              { icon: Tv, label: "Suite Feature", value: cabin.specs.entertainment },
            ];

            return (
              <motion.article
                key={cabin.id}
                id={`cabin-panel-${cabin.id}`}
                initial={false}
                animate={{ flexGrow: isOpen ? 4.4 : 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.72,
                  ease: LUXURY_EASE,
                }}
                className="group relative flex min-h-0 w-full flex-col justify-center overflow-hidden border-b border-[#C5A24E]/25 bg-[#051814] last:border-b-0"
              >
                {/* Full-Bleed Suite Background Photography */}
                <img
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  width={1024}
                  height={684}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className={
                    isOpen
                      ? "nusex-photo-grade absolute inset-0 h-full w-full scale-100 object-cover object-center opacity-85 transition-[transform,opacity] duration-700 ease-out"
                      : "nusex-photo-grade absolute inset-0 h-full w-full scale-[1.03] object-cover object-center opacity-30 transition-[transform,opacity] duration-700 ease-out group-hover:opacity-45"
                  }
                />

                {/* Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className={
                    isOpen
                      ? "absolute inset-0 bg-gradient-to-t from-[#051814]/95 via-[#051814]/70 to-[#051814]/45 md:bg-gradient-to-r md:from-[#051814]/90 md:via-[#051814]/55 md:to-[#051814]/92"
                      : "absolute inset-0 bg-gradient-to-r from-[#051814]/90 via-[#051814]/70 to-[#051814]/90"
                  }
                />

                {!isOpen ? (
                  /* Collapsed Row: Solely the Suite Title */
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-controls={`cabin-panel-${cabin.id}`}
                    onClick={() => scrollToTier(idx)}
                    className="relative z-10 flex h-full w-full items-center text-left focus-visible:outline-2 focus-visible:outline-[#C5A24E] cursor-pointer"
                  >
                    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] transition-colors duration-200 group-hover:text-[#DFC378] sm:text-3xl lg:text-4xl">
                        {cabin.name}
                      </h3>
                    </div>
                  </button>
                ) : (
                  /* Expanded Panel: Left Title + Right Stacked Vertical Specs */
                  <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`open-${cabin.id}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: LUXURY_EASE,
                        }}
                        className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-12"
                      >
                        {/* Left: Suite Title */}
                        <div className="md:col-span-6">
                          <h3 className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#DFC378] sm:text-4xl lg:text-5xl">
                            {cabin.name}
                          </h3>
                          <DoubleGoldDivider className="mt-4 max-w-[160px]" />
                        </div>

                        {/* Right: Top-to-Bottom Vertical Spec Stack (<dl> -> <div> -> <dt> + <dd>) */}
                        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
                          <dl className="flex flex-col space-y-3.5 sm:space-y-4">
                            {iconSpecs.map((spec) => {
                              const Icon = spec.icon;
                              return (
                                <div key={spec.label} className="min-w-0">
                                  <dt className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#9AB3AC]">
                                    <Icon
                                      className="size-3.5 shrink-0 text-[#C5A24E]"
                                      aria-hidden="true"
                                    />
                                    <span>{spec.label}</span>
                                  </dt>
                                  <dd className="mt-0.5 text-sm font-medium text-[#F0F0EF] sm:text-base">
                                    {spec.value}
                                  </dd>
                                </div>
                              );
                            })}
                          </dl>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
