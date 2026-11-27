"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Bath, BedDouble, Tv, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";

interface CabinsSectionProps {
  onSelectCabin?: (cabinName: string) => void;
}

/**
 * Featherlight Scroll-Driven Full-Screen Width Vertical Stack (Compact -> Advance -> Signature):
 * - Section heading visually omitted per architectural direction (sr-only H2 preserved for accessibility),
 *   reallocating full height & width to the suites themselves.
 * - Uses native CSS flex-grow transition (zero JS per-frame layout loops) and light scrim fades
 *   inside a snappy 165dvh sticky runway for 120fps butter-smooth scrolling.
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
    const next = latest < 0.32 ? 0 : latest < 0.66 ? 1 : 2;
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
    const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.48 : 0.92;
    window.scrollTo({
      top: runwayTop + scrollableDistance * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="cabins"
      aria-labelledby="cabins-heading"
      className="bg-[#103B32] text-[#F0F0EF]"
    >
      <h2 id="cabins-heading" className="sr-only">
        Private Sleeper Suites: Compact, Advance, and Signature Class
      </h2>

      {/* Snappy Sticky Scroll Runway (165dvh total for effortless traversal) */}
      <div
        ref={runwayRef}
        className="relative h-[160dvh] min-h-[920px] w-full sm:h-[170dvh]"
      >
        <div className="sticky top-[78px] flex h-[calc(100dvh-78px)] min-h-[560px] max-h-[860px] w-full flex-col overflow-hidden border-y border-[#C5A24E]/25 bg-[#051814]">
          {CABIN_CLASSES.map((cabin: CabinClass, idx: number) => {
            const isOpen = idx === activeIndex;
            const iconSpecs = [
              { icon: Users, label: "Capacity", value: cabin.specs.capacity },
              { icon: BedDouble, label: "Sleeping", value: cabin.specs.bedConfig },
              { icon: Bath, label: "Washroom", value: cabin.specs.bathroom },
              { icon: Tv, label: "Suite Feature", value: cabin.specs.entertainment },
            ];

            return (
              <article
                key={cabin.id}
                id={`cabin-panel-${cabin.id}`}
                style={{ flexGrow: isOpen ? 5 : 1 }}
                className="group relative flex min-h-0 w-full flex-col justify-center overflow-hidden border-b border-[#C5A24E]/25 bg-[#051814] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] last:border-b-0"
              >
                {/* Crisp Full-Bleed Suite Photography (opacity transition on GPU only) */}
                <img
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  width={1024}
                  height={684}
                  decoding="async"
                  loading={idx === 0 ? "eager" : "lazy"}
                  className={
                    isOpen
                      ? "pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover object-center opacity-85 transition-opacity duration-500"
                      : "pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover object-center opacity-30 transition-opacity duration-500 group-hover:opacity-45"
                  }
                />

                {/* Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className={
                    isOpen
                      ? "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/95 via-[#051814]/65 to-[#051814]/45 md:bg-gradient-to-r md:from-[#051814]/90 md:via-[#051814]/50 md:to-[#051814]/90"
                      : "pointer-events-none absolute inset-0 bg-gradient-to-r from-[#051814]/90 via-[#051814]/70 to-[#051814]/90"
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
                    <motion.div
                      key={`open-${cabin.id}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.3,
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
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
