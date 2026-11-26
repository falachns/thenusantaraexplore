"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bath, BedDouble, Tv, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";

interface CabinsSectionProps {
  onSelectCabin?: (cabinName: string) => void;
}

/**
 * 1-Per-1 Discrete Smooth Scroll Showcase (Compact -> Advance -> Signature):
 * - First downward entry cleanly seats the stage with Compact Class open.
 * - Each subsequent deliberate scroll gesture steps cleanly by exactly +1 suite
 *   (Compact -> Advance -> Signature), resisting inertial overshoots, before
 *   releasing scroll naturally down into Facilities.
 * - Upward scroll enters on Signature Class and steps back 1-by-1 cleanly.
 * - Clicking any collapsed suite title selects it directly.
 */
export function CabinsSection(_props: CabinsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const hasSeatedRef = useRef(false);
  const lockUntilRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const lastDeltaRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchHandledRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const updateIndex = (next: number) => {
    const clamped = Math.max(0, Math.min(2, next));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
  };

  // Sync state when navigating via navbar anchor links or scrollbar dragging
  useEffect(() => {
    const syncByPosition = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;

      if (rect.top > vh * 0.65) {
        // Visitor is above Cabins
        hasSeatedRef.current = false;
        if (activeIndexRef.current !== 0) updateIndex(0);
      } else if (rect.bottom < vh * 0.35) {
        // Visitor is below Cabins
        hasSeatedRef.current = false;
        if (activeIndexRef.current !== 2) updateIndex(2);
      }
    };
    window.addEventListener("scroll", syncByPosition, { passive: true });
    return () => window.removeEventListener("scroll", syncByPosition);
  }, []);

  // Discrete 1-by-1 wheel state machine
  useEffect(() => {
    const stepCooldown = prefersReducedMotion ? 200 : 620;
    const seatCooldown = prefersReducedMotion ? 180 : 480;

    const handleWheel = (e: WheelEvent) => {
      const sec = sectionRef.current;
      if (!sec) return;

      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const absDelta = Math.abs(e.deltaY);
      if (absDelta < 4) return;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const now = performance.now();
      const idx = activeIndexRef.current;

      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      // Active capture zones near sticky resting position (top: 78px)
      const inZoneDown = rect.top <= 165 && rect.bottom >= vh - 85;
      const inZoneUp = rect.top <= 85 && rect.bottom >= vh - 165;

      if (goingDown && !inZoneDown) {
        lastWheelTimeRef.current = now;
        lastDeltaRef.current = absDelta;
        return;
      }
      if (goingUp && !inZoneUp) {
        lastWheelTimeRef.current = now;
        lastDeltaRef.current = absDelta;
        return;
      }

      // Already seated at boundary -> let user exit naturally cleanly
      if (hasSeatedRef.current) {
        if (goingDown && idx >= 2 && now >= lockUntilRef.current) {
          return;
        }
        if (goingUp && idx <= 0 && now >= lockUntilRef.current) {
          return;
        }
      }

      // Intercept scroll inside Cabins showcase
      e.preventDefault();

      const timeSinceLastTick = now - lastWheelTimeRef.current;
      const isFreshSwipe =
        timeSinceLastTick > 110 || absDelta > lastDeltaRef.current * 1.45;
      const isCooldownOver = now >= lockUntilRef.current;

      lastWheelTimeRef.current = now;
      lastDeltaRef.current = absDelta;

      // Case 1: Arriving into Cabins for the first time -> Catch & seat cleanly on arrival suite
      if (!hasSeatedRef.current) {
        hasSeatedRef.current = true;
        lockUntilRef.current = now + seatCooldown;
        updateIndex(goingDown ? 0 : 2);
        window.scrollTo({
          top: window.scrollY + rect.top - 78,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        return;
      }

      // Case 2: Ignore inertia tails or mid-transition ticks
      if (!isCooldownOver || !isFreshSwipe) {
        return;
      }

      // Case 3: Advance strictly by 1 suite
      const nextIdx = goingDown ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx <= 2) {
        lockUntilRef.current = now + stepCooldown;
        if (Math.abs(rect.top - 78) > 8) {
          window.scrollTo({
            top: window.scrollY + rect.top - 78,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
        updateIndex(nextIdx);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [prefersReducedMotion]);

  // Mobile Touch 1-by-1 Swipe Handler
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchHandledRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const startY = touchStartYRef.current;
      const sec = sectionRef.current;
      if (startY === null || !sec || touchHandledRef.current) return;

      const currentY = e.touches[0].clientY;
      const dy = startY - currentY; // dy > 0 = swipe up (scroll down)
      if (Math.abs(dy) < 26) return;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const idx = activeIndexRef.current;
      const goingDown = dy > 0;
      const goingUp = dy < 0;

      const inZoneDown = goingDown && rect.top <= 130 && rect.bottom >= vh - 85;
      const inZoneUp = goingUp && rect.top <= 85 && rect.bottom >= vh - 130;

      if (!inZoneDown && !inZoneUp) return;

      if (hasSeatedRef.current) {
        if ((goingDown && idx >= 2) || (goingUp && idx <= 0)) {
          return;
        }
      }

      e.preventDefault();
      touchHandledRef.current = true;

      if (!hasSeatedRef.current) {
        hasSeatedRef.current = true;
        updateIndex(goingDown ? 0 : 2);
        window.scrollTo({
          top: window.scrollY + rect.top - 78,
          behavior: "smooth",
        });
        return;
      }

      const nextIdx = goingDown ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx <= 2) {
        window.scrollTo({
          top: window.scrollY + rect.top - 78,
          behavior: "smooth",
        });
        updateIndex(nextIdx);
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchHandledRef.current = false;
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const handleCardSelect = (idx: number) => {
    hasSeatedRef.current = true;
    lockUntilRef.current = performance.now() + 300;
    updateIndex(idx);
    const sec = sectionRef.current;
    if (sec) {
      const rect = sec.getBoundingClientRect();
      if (Math.abs(rect.top - 78) > 10) {
        window.scrollTo({
          top: window.scrollY + rect.top - 78,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="cabins"
      aria-labelledby="cabins-heading"
      className="relative bg-[#103B32] text-[#F0F0EF]"
    >
      <h2 id="cabins-heading" className="sr-only">
        Private Sleeper Suites: Compact, Advance, and Signature Class
      </h2>

      {/* Sticky 1-Viewport Stage (+32px safety cushion to avoid edge release jitter) */}
      <div className="relative h-[calc(100dvh+32px)] min-h-[620px] w-full">
        <div className="sticky top-[78px] flex h-[calc(100dvh-78px)] min-h-[580px] max-h-[860px] w-full flex-col overflow-hidden border-y border-[#C5A24E]/25 bg-[#051814]">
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
                <img
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  width={1024}
                  height={684}
                  decoding="async"
                  loading="eager"
                  className={
                    isOpen
                      ? "pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover object-center opacity-85 transition-opacity duration-500"
                      : "pointer-events-none absolute inset-0 h-full w-full transform-gpu object-cover object-center opacity-30 transition-opacity duration-500 group-hover:opacity-45"
                  }
                />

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
                    onClick={() => handleCardSelect(idx)}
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
                        duration: prefersReducedMotion ? 0 : 0.32,
                        ease: LUXURY_EASE,
                      }}
                      className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-12"
                    >
                      <div className="md:col-span-6">
                        <h3 className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#DFC378] sm:text-4xl lg:text-5xl">
                          {cabin.name}
                        </h3>
                        <DoubleGoldDivider className="mt-4 max-w-[160px]" />
                      </div>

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
