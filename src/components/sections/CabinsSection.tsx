"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, BedDouble, Bath, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider, KawungRosette } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxBadge, ReluxButton } from "@/components/relux/Primitives";

interface CabinsSectionProps {
  onSelectCabin: (cabinName: string) => void;
}

/**
 * Classes & Cabins Section (Fixes Audit #1, #10, #13):
 * - Enforces Brief order: Compact -> Advance -> Signature
 * - Differentiates each tier honestly (no identical "170 m² / King Size / Bath Tub")
 * - Includes per-cabin "Enquire About This Cabin" CTA + At-a-Glance Comparison Table
 */
export function CabinsSection({ onSelectCabin }: CabinsSectionProps) {
  const handleEnquire = (cabin: CabinClass) => {
    onSelectCabin(cabin.name);
    const target = document.getElementById("inquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="cabins"
      aria-labelledby="cabins-heading"
      className="bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="max-w-xl">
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
            Three private sleeper tiers across Java.
          </p>
        </LuxuryReveal>

        {/* 1. Cabin Cards (Compact -> Advance -> Signature, responsive tablet 2-col + flagship span) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {CABIN_CLASSES.map((cabin, idx) => {
            const isSignature = cabin.id === "signature";
            return (
              <motion.article
                key={cabin.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.9, delay: idx * 0.1, ease: LUXURY_EASE }}
                className={
                  isSignature
                    ? "flex min-w-0 flex-col overflow-hidden rounded-none border border-[#C5A24E] bg-[#092620] md:col-span-2 lg:col-span-1"
                    : "flex min-w-0 flex-col overflow-hidden rounded-none border border-[#C5A24E]/35 bg-[#092620]/85"
                }
              >
                <div className="relative overflow-hidden bg-[#051814]">
                  <img
                    src={cabin.image}
                    alt={cabin.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className={
                      isSignature
                        ? "nusex-photo-grade aspect-[4/3] w-full object-cover md:aspect-[16/9] lg:aspect-[4/3]"
                        : "nusex-photo-grade aspect-[4/3] w-full object-cover"
                    }
                  />
                  {isSignature && (
                    <div className="absolute right-3 top-3">
                      <ReluxBadge tone="gold">Flagship Suite</ReluxBadge>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A24E]">
                      {cabin.officialLabel} CLASS
                    </span>
                    <KawungRosette size={16} color="#C5A24E" />
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF]">
                    {cabin.name}
                  </h3>
                  <p className="mt-1 text-xs italic text-[#DFC378]">
                    {cabin.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#D7E2DE]">
                    {cabin.description}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-y border-[#C5A24E]/20 py-4 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-[#9AB3AC]">
                        <Users className="size-3.5 text-[#C5A24E]" aria-hidden="true" />
                        Capacity
                      </dt>
                      <dd className="text-right font-medium tabular-nums text-[#F0F0EF]">
                        {cabin.specs.capacity}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-[#9AB3AC]">
                        <BedDouble className="size-3.5 text-[#C5A24E]" aria-hidden="true" />
                        Sleeping
                      </dt>
                      <dd className="text-right font-medium text-[#F0F0EF]">
                        {cabin.specs.bedConfig}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-[#9AB3AC]">
                        <Bath className="size-3.5 text-[#C5A24E]" aria-hidden="true" />
                        Washroom
                      </dt>
                      <dd className="text-right font-medium text-[#F0F0EF]">
                        {cabin.specs.bathroom}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#C7D4cf]">
                    {cabin.specs.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1 shrink-0 rounded-none bg-[#C5A24E]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <ReluxButton
                      variant={isSignature ? "gold" : "outline-gold"}
                      size="md"
                      onClick={() => handleEnquire(cabin)}
                      className="w-full justify-between"
                    >
                      <span>Enquire About This Cabin</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </ReluxButton>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 2. Side-by-Side Comparison Table (Brief Page 6 Requirement) */}
        <LuxuryReveal className="mt-16 min-w-0 rounded-none border border-[#C5A24E]/35 bg-[#092620] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF]">
                Cabin Comparison at a Glance
              </h3>
              <p className="mt-1 text-xs text-[#C7D4cf]">
                Specifications marked [TBC] await final Business release sheet
                confirmation.
              </p>
            </div>
            <ReluxBadge tone="tbc">Compact → Advance → Signature</ReluxBadge>
          </div>

          <DoubleGoldDivider className="my-6" />

          {/* Better-layout cue for horizontally scrollable table on mobile */}
          <p className="mb-2 text-[11px] italic text-[#DFC378] sm:hidden">
            Swipe horizontally to compare all three cabin classes →
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#C5A24E]/35 text-xs uppercase tracking-wider text-[#C5A24E]">
                  <th scope="col" className="py-3.5 pr-4 font-semibold">
                    Specification
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Compact Class
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Advance Class
                  </th>
                  <th scope="col" className="pl-4 py-3.5 font-semibold text-[#DFC378]">
                    Signature Class
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5A24E]/15 text-[#D7E2DE]">
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-[#F0F0EF]">
                    Capacity per Cabin
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3.5 tabular-nums first:pl-0">
                      {c.specs.capacity}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-[#F0F0EF]">
                    Bed Configuration
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3.5">
                      {c.specs.bedConfig}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-[#F0F0EF]">
                    Bathroom Access
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3.5">
                      {c.specs.bathroom}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-[#F0F0EF]">
                    Cabin Dimensions
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3.5 tabular-nums italic text-[#9AB3AC]">
                      {c.specs.cabinSize}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-[#F0F0EF]">
                    Entertainment &amp; Lounge
                  </th>
                  {CABIN_CLASSES.map((c) => (
                    <td key={c.id} className="px-4 py-3.5">
                      {c.specs.entertainment}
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
