"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MapPin, Pause, Play } from "lucide-react";
import { ROUTE_CORRIDORS } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxBadge } from "@/components/relux/Primitives";
import { cn } from "@/lib/utils";

/**
 * Journey & Routes Section:
 * - Features the campaign motion film (/videos/hero-web.mp4) relocated from Hero
 * - Architectural 0px framing with interactive Corridor selector
 */
export function JourneyRoutesSection() {
  const [selectedId, setSelectedId] = useState(ROUTE_CORRIDORS[0].id);
  const [videoPaused, setVideoPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const corridor =
    ROUTE_CORRIDORS.find((c) => c.id === selectedId) ?? ROUTE_CORRIDORS[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
      setVideoPaused(true);
    }
  }, []);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-t border-[#C5A24E]/25 bg-[#092620] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Corridor Timeline Card */}
          <div className="min-w-0 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={corridor.id}
                initial={{ opacity: 0.35, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="h-full rounded-none border border-[#C5A24E]/30 bg-[#103B32]/55 p-6 sm:p-8"
              >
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
                        className="absolute -left-7 top-1 flex size-5 items-center justify-center rounded-none border border-[#C5A24E] bg-[#092620] text-[10px] font-semibold tabular-nums text-[#DFC378]"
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
                    className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#C5A24E] px-6 py-2.5 text-sm font-semibold text-[#051814] transition-colors duration-150 hover:bg-[#DFC378]"
                  >
                    Plan Your Journey
                  </a>
                  <span className="text-xs text-[#C7D4cf]">
                    Private charter &amp; group inquiries welcome
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Relocated Campaign Journey Film + Journey Format */}
          <LuxuryReveal delay={0.12} className="flex min-w-0 flex-col gap-5 lg:col-span-6">
            <div className="relative overflow-hidden rounded-none border border-[#C5A24E]/35 bg-[#051814]">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/hero-corridor.webp"
                aria-label="The Nusantara Explorer VVIP campaign journey film"
                className="aspect-video w-full object-cover object-center brightness-[1.06] contrast-[1.04]"
              >
                <source src="/videos/hero-web.mp4" type="video/mp4" />
              </video>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#051814]/85 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFC378]">
                  Voyage Film · Java Rail Sanctuary
                </span>
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPaused ? "Play journey film" : "Pause journey film"}
                  className="inline-flex size-9 items-center justify-center rounded-none border border-[#C5A24E]/60 bg-[#051814]/75 text-[#DFC378] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#103B32] cursor-pointer"
                >
                  {videoPaused ? (
                    <Play className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="size-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-none border border-[#C5A24E]/30 bg-[#051814]">
                <img
                  src={corridor.image}
                  alt={corridor.imageAlt}
                  width={1024}
                  height={683}
                  loading="lazy"
                  className="nusex-photo-grade aspect-[16/10] h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center rounded-none border border-[#C5A24E]/25 bg-[#051814]/70 p-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                  Journey Format
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D7E2DE]">
                  Unlike conventional point-to-point trains, The Nusantara Explorer
                  functions as a private rail residence across Javanese mountains
                  and coastal plains.
                </p>
              </div>
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
