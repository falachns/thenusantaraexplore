"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin } from "lucide-react";
import { ROUTE_CORRIDORS } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { cn } from "@/lib/utils";

/**
 * Journey & Corridors Section:
 * Architectural horizontal layout flowing left-to-right:
 * Title + Corridor Tabs -> Route Title -> Horizontal Stop Spine (1 -> N)
 */
export function JourneyRoutesSection() {
  const [selectedId, setSelectedId] = useState(ROUTE_CORRIDORS[0].id);
  const corridor =
    ROUTE_CORRIDORS.find((c) => c.id === selectedId) ?? ROUTE_CORRIDORS[0];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-[#C5A24E]/25 bg-[#092620] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header Row: 2-font Section Title + Corridor Tabs */}
        <LuxuryReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="journey-heading"
              className="text-3xl leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
            >
              <span className="font-[family-name:var(--font-sans)] font-light">
                Curated{" "}
              </span>
              <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
                Journeys
              </span>
              <span className="font-[family-name:var(--font-sans)] font-light">
                {" "}
                &amp; Java Corridors
              </span>
            </h2>
          </div>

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
        </LuxuryReveal>

        {/* Horizontal Corridor Panel: Route Title -> Horizontal Left-to-Right Rail Track */}
        <AnimatePresence mode="wait">
          <motion.div
            key={corridor.id}
            initial={{ opacity: 0.35, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            className="mt-10 rounded-none border border-[#C5A24E]/30 bg-[#103B32]/50 p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
              <div>
                <h3 className="text-2xl leading-tight text-[#F0F0EF] sm:text-3xl">
                  <span className="font-[family-name:var(--font-sans)] font-light">
                    {corridor.id === "southern" ? "Java Southern " : "Java Northern "}
                  </span>
                  <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
                    {corridor.id === "southern"
                      ? "Cultural Corridor"
                      : "Heritage Corridor"}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm text-[#D7E2DE]">{corridor.subtitle}</p>
              </div>

              <span className="text-xs uppercase tracking-[0.2em] text-[#C5A24E]">
                {corridor.stops.length} Destinations
              </span>
            </div>

            <DoubleGoldDivider className="my-8" />

            {/* Left-to-Right Horizontal Route Timeline (stacks cleanly on narrow mobile < md) */}
            <ol className="relative grid grid-cols-1 gap-6 pl-8 before:absolute before:bottom-3 before:left-[9px] before:top-2 before:w-px before:bg-[#C5A24E]/45 md:grid-flow-col md:auto-cols-fr md:gap-5 md:pl-0 md:before:left-0 md:before:right-0 md:before:top-[13px] md:before:bottom-auto md:before:h-px md:before:w-full">
              {corridor.stops.map((stop, index) => (
                <li
                  key={stop.city}
                  className="relative flex min-w-0 flex-col md:pt-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-0.5 flex size-6 items-center justify-center rounded-none border border-[#C5A24E] bg-[#092620] text-[11px] font-semibold tabular-nums text-[#DFC378] md:left-0 md:top-0 md:size-7"
                  >
                    {index + 1}
                  </span>

                  <div className="flex items-start gap-1.5">
                    <MapPin
                      className="mt-0.5 size-3.5 shrink-0 text-[#C5A24E]"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-display)] text-lg leading-snug text-[#F0F0EF]">
                      {stop.city}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#C7D4cf] md:pl-5">
                    {stop.note}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
