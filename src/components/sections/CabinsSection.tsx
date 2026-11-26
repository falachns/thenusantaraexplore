"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bath, BedDouble, Tv, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider, KawungRosette } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxBadge, ReluxButton } from "@/components/relux/Primitives";
import { cn } from "@/lib/utils";

interface CabinsSectionProps {
  onSelectCabin: (cabinName: string) => void;
}

/**
 * Interactive Framer Cabin Showcase + To-The-Point Icon Specs:
 * - Desktop/Tablet: Smooth Framer expanding split gallery (Compact -> Advance -> Signature)
 * - Mobile: Interactive tab selector with animated layout transition
 * - Concise icon-driven specifications without repetitive marketing copy
 */
export function CabinsSection({ onSelectCabin }: CabinsSectionProps) {
  const [activeId, setActiveId] = useState<CabinClass["id"]>("signature");
  const activeCabin =
    CABIN_CLASSES.find((c) => c.id === activeId) ?? CABIN_CLASSES[2];

  const handleEnquire = (cabin: CabinClass) => {
    onSelectCabin(cabin.name);
    const target = document.getElementById("inquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const iconSpecs = [
    { icon: Users, label: "Capacity", value: activeCabin.specs.capacity },
    { icon: BedDouble, label: "Sleeping", value: activeCabin.specs.bedConfig },
    { icon: Bath, label: "Washroom", value: activeCabin.specs.bathroom },
    { icon: Tv, label: "Suite Feature", value: activeCabin.specs.entertainment },
  ];

  return (
    <section
      id="cabins"
      aria-labelledby="cabins-heading"
      className="bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2
              id="cabins-heading"
              className="text-3xl leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
            >
              <span className="font-[family-name:var(--font-sans)] font-light">
                Three Ways to Experience{" "}
              </span>
              <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
                Comfort
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D7E2DE]">
              <span className="font-medium text-[#DFC378]">
                Compact, Advance, and Signature.
              </span>{" "}
              Three private sleeper tiers across Indonesia.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select cabin class"
            className="inline-flex max-w-full flex-wrap border border-[#C5A24E]/35 bg-[#092620] p-1"
          >
            {CABIN_CLASSES.map((c) => {
              const selected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    "relative min-h-10 px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-200 cursor-pointer",
                    selected
                      ? "text-[#051814]"
                      : "text-[#D7E2DE] hover:text-[#DFC378]"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="cabin-tab-pill"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 bg-[#C5A24E]"
                    />
                  )}
                  <span className="relative z-10">{c.officialLabel}</span>
                </button>
              );
            })}
          </div>
        </LuxuryReveal>

        {/* Desktop & Tablet: Framer Interactive Expanding Split Gallery */}
        <LuxuryReveal delay={0.1} className="mt-10 hidden md:flex md:h-[440px] lg:h-[500px] gap-3">
          {CABIN_CLASSES.map((cabin) => {
            const isActive = cabin.id === activeId;
            return (
              <motion.article
                key={cabin.id}
                layout
                onClick={() => setActiveId(cabin.id)}
                onMouseEnter={() => setActiveId(cabin.id)}
                transition={{ layout: { duration: 0.55, ease: LUXURY_EASE } }}
                className={cn(
                  "group relative flex min-w-0 cursor-pointer overflow-hidden rounded-none border transition-colors duration-300",
                  isActive
                    ? "flex-[2.6] border-[#C5A24E]"
                    : "flex-[1] border-[#C5A24E]/30 hover:border-[#C5A24E]/75"
                )}
              >
                <img
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className={cn(
                    "nusex-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out",
                    isActive ? "scale-100" : "scale-[1.05] opacity-75 group-hover:opacity-95"
                  )}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/92 via-[#051814]/25 via-45% to-[#051814]/20"
                />

                {cabin.id === "signature" && (
                  <div className="absolute right-4 top-4 z-10">
                    <ReluxBadge tone="gold">Flagship</ReluxBadge>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#DFC378]">
                      {cabin.officialLabel} CLASS
                    </span>
                    <KawungRosette size={14} color="#C5A24E" />
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] lg:text-3xl">
                    {cabin.name}
                  </h3>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="mt-1.5 max-w-lg text-sm italic text-[#D7E2DE]"
                    >
                      {cabin.tagline}
                    </motion.p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </LuxuryReveal>

        {/* Mobile Interactive Framer Card View */}
        <div className="mt-8 md:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeCabin.id}
              initial={{ opacity: 0.3, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="relative overflow-hidden border border-[#C5A24E] bg-[#092620]"
            >
              <img
                src={activeCabin.image}
                alt={activeCabin.imageAlt}
                width={800}
                height={600}
                className="nusex-photo-grade aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#DFC378]">
                  {activeCabin.officialLabel} CLASS
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[#F0F0EF]">
                  {activeCabin.name}
                </h3>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Active Cabin Concise Icon Specs Bar + Single Direct Enquire Action */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`specs-${activeCabin.id}`}
            initial={{ opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="mt-5 border border-[#C5A24E]/35 bg-[#092620]/90 p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <dl className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {iconSpecs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div key={spec.label} className="flex min-w-0 items-start gap-2.5">
                      <Icon
                        className="mt-0.5 size-4 shrink-0 text-[#C5A24E]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <dt className="text-[11px] uppercase tracking-wider text-[#9AB3AC]">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-[#F0F0EF]">
                          {spec.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <ReluxButton
                variant="gold"
                size="md"
                onClick={() => handleEnquire(activeCabin)}
                className="w-full shrink-0 justify-between lg:w-auto lg:min-w-[230px]"
              >
                <span>Enquire About This Cabin</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </ReluxButton>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Compact Comparison Matrix */}
        <LuxuryReveal className="mt-10 min-w-0 border border-[#C5A24E]/30 bg-[#092620]/70 p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#F0F0EF] sm:text-2xl">
              Comparison at a Glance
            </h3>
            <span className="text-[11px] italic text-[#C7D4cf]">
              Compact → Advance → Signature · Specs [TBC] await Business confirmation
            </span>
          </div>

          <DoubleGoldDivider className="my-5" />

          <p className="mb-2 text-[11px] italic text-[#DFC378] sm:hidden">
            Swipe horizontally to compare →
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#C5A24E]/30 text-xs uppercase tracking-wider text-[#C5A24E]">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Feature
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Compact
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Advance
                  </th>
                  <th scope="col" className="pl-4 py-3 font-semibold text-[#DFC378]">
                    Signature
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5A24E]/15 text-[#D7E2DE]">
                <tr>
                  <th scope="row" className="py-3 pr-4 font-medium text-[#F0F0EF]">
                    Capacity
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3 tabular-nums">
                      {c.specs.capacity}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3 pr-4 font-medium text-[#F0F0EF]">
                    Sleeping
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3">
                      {c.specs.bedConfig}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3 pr-4 font-medium text-[#F0F0EF]">
                    Washroom
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3">
                      {c.specs.bathroom}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3 pr-4 font-medium text-[#F0F0EF]">
                    Dimensions
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3 tabular-nums italic text-[#9AB3AC]">
                      {c.specs.cabinSize}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
