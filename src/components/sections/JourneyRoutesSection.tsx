"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MapPin } from "lucide-react";
import { ROUTE_CORRIDORS } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { ReluxBadge } from "@/components/relux/Primitives";
import { cn } from "@/lib/utils";

/**
 * Journey & Routes Section (Fixes Audit #5: Site A had zero Journey/Routes content)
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
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="journey-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
            >
              Curated Journeys &amp; Java Corridors
            </h2>
            <p className="mt-3 text-base text-[#D7E2DE]">
              Designed for private charters and curated open trips across Java’s
              scenic Northern and Southern railway spines.{" "}
              <span className="italic text-[#DFC378]">
                Exact departure schedules are confirmed per voyage release.
              </span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Railway corridors"
            className="inline-flex max-w-full flex-wrap rounded-xl border border-[#C5A24E]/35 bg-[#051814] p-1"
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
                    "min-h-10 rounded-lg px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer",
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
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={corridor.id}
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="min-w-0 rounded-2xl border border-[#C5A24E]/30 bg-[#103B32]/55 p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ReluxBadge tone="tbc">{corridor.format}</ReluxBadge>
                <span className="text-xs italic text-[#DFC378]">
                  {corridor.duration}
                </span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] sm:text-3xl">
                {corridor.name}
              </h3>
              <p className="mt-1 text-sm text-[#D7E2DE]">{corridor.subtitle}</p>

              <DoubleGoldDivider className="my-6" />

              <ol className="relative space-y-5 pl-7 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-px before:bg-[#C5A24E]/45">
                {corridor.stops.map((stop, index) => (
                  <li
                    key={stop.city}
                    className="relative flex flex-wrap items-baseline justify-between gap-2 sm:gap-4"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 top-1 flex size-5 items-center justify-center rounded-full border border-[#C5A24E] bg-[#092620] text-[10px] font-semibold tabular-nums text-[#DFC378]"
                    >
                      {index + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0 text-[#C5A24E]" aria-hidden="true" />
                      <span className="font-medium text-[#F0F0EF]">{stop.city}</span>
                    </div>
                    <span className="text-xs text-[#C7D4cf]">{stop.note}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border-t border-[#C5A24E]/25 pt-6">
                <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                  Included on Every Voyage
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {corridor.included.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-[#D7E2DE]"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[#C5A24E]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#inquiry"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#C5A24E] px-6 py-2.5 text-sm font-semibold text-[#051814] transition-colors duration-150 hover:bg-[#DFC378]"
                >
                  Plan Your Journey
                </a>
                <span className="text-xs text-[#C7D4cf]">
                  Private charter &amp; group inquiries welcome
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#C5A24E]/30 bg-[#051814]">
                <img
                  src={corridor.image}
                  alt={corridor.imageAlt}
                  width={1024}
                  height={683}
                  loading="lazy"
                  className="nusex-photo-grade aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="rounded-2xl border border-[#C5A24E]/25 bg-[#051814]/70 p-6">
                <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                  Journey Format
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D7E2DE]">
                  Unlike conventional point-to-point trains, The Nusantara Explorer
                  functions as a private rail residence. Wake to Javanese
                  volcanoes and coastal plains while dining and lounging at your
                  own pace.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
