"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin } from "lucide-react";
import { ROUTE_CORRIDORS } from "@/data/nusantara";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { cn } from "@/lib/utils";

/**
 * Curated Cultural Experience / Corridor Routes Section:
 * - Consistent generous vertical spacing top & bottom (py-24 sm:py-28 lg:py-32)
 * - Clean borderless transition from section title to tabs/destination bar
 * - Full-width horizontal rail track spanning flush left-to-right on desktop,
 *   with line terminating cleanly inside the final checkpoint number box.
 */
export function JourneyRoutesSection() {
  const [selectedId, setSelectedId] = useState(ROUTE_CORRIDORS[0].id);
  const corridor =
    ROUTE_CORRIDORS.find((c) => c.id === selectedId) ?? ROUTE_CORRIDORS[0];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-[#C5A24E]/25 bg-[#092620] py-24 text-[#F0F0EF] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Clean Standalone Section Title */}
        <LuxuryReveal>
          <h2
            id="journey-heading"
            className="text-balance text-3xl font-light leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
          >
            <span className="font-[family-name:var(--font-sans)] font-light">
              Curated Cultural{" "}
            </span>
            <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
              Experience
            </span>
          </h2>
        </LuxuryReveal>

        {/* Sub-Row (No divider line): Tabs on Left, Destinations Count on Right */}
        <div className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Railway corridors"
              className="inline-flex max-w-full flex-wrap rounded-none border border-[#C5A24E]/35 bg-[#051814] p-1"
            >
              {ROUTE_CORRIDORS.map((item) => {
                const active = item.id === corridor.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "min-h-10 rounded-none px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer",
                      active
                        ? "bg-[#C5A24E] text-[#051814]"
                        : "text-[#D7E2DE] hover:text-[#F0F0EF]"
                    )}
                  >
                    {item.id === "southern" ? "Southern Corridor" : "Northern Corridor"}
                  </button>
                );
              })}
            </div>

            <span className="text-xs uppercase tabular-nums tracking-[0.2em] text-[#C5A24E]">
              {corridor.stops.length} Destinations
            </span>
          </div>

          {/* Containerless Horizontal Corridor Route */}
          <AnimatePresence mode="wait">
            <motion.div
              key={corridor.id}
              initial={{ opacity: 0.35, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
            >
              {/* Full-Width Horizontal Rail Timeline: Line starts in Box 1 and ends inside Last Box */}
              <ol className="relative mt-8 flex flex-col gap-0 md:mt-10 md:flex-row md:items-start md:justify-between md:gap-4">
                {/* Desktop Continuous Track Span ending cleanly at last checkpoint center */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[14px] right-[14px] top-[14px] hidden h-px bg-[#C5A24E]/45 md:block"
                />

                {corridor.stops.map((stop, index) => {
                  const isFirst = index === 0;
                  const isLast = index === corridor.stops.length - 1;

                  return (
                    <li
                      key={stop.city}
                      className={cn(
                        "relative flex min-w-0 flex-col pl-9 md:pl-0",
                        !isLast ? "pb-6 md:pb-0" : "pb-0",
                        isFirst && "md:items-start md:text-left",
                        !isFirst && !isLast && "md:items-center md:text-center",
                        isLast && "md:items-end md:text-right"
                      )}
                    >
                      {/* Mobile Vertical Line connecting down to the next box ONLY */}
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-[11px] top-6 w-px bg-[#C5A24E]/45 md:hidden"
                        />
                      )}

                      {/* Square Number Box (masks track line neatly behind) */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 z-10 flex size-6 items-center justify-center rounded-none border border-[#C5A24E] bg-[#092620] text-[11px] font-semibold tabular-nums text-[#DFC378] md:relative md:size-7"
                      >
                        {index + 1}
                      </span>

                      <div
                        className={cn(
                          "mt-0 flex items-center gap-1.5 md:mt-3.5",
                          isLast && "md:flex-row-reverse"
                        )}
                      >
                        <MapPin
                          className="size-3.5 shrink-0 text-[#C5A24E]"
                          aria-hidden="true"
                        />
                        <span className="font-[family-name:var(--font-display)] text-lg leading-snug text-[#F0F0EF]">
                          {stop.city}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-1 text-xs text-[#C7D4cf]",
                          !isFirst && !isLast && "md:text-center",
                          isLast && "md:text-right"
                        )}
                      >
                        {stop.note}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
