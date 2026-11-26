"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bath, BedDouble, Minus, Plus, Tv, Users } from "lucide-react";
import { CABIN_CLASSES, type CabinClass } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxButton } from "@/components/relux/Primitives";

interface CabinsSectionProps {
  onSelectCabin: (cabinName: string) => void;
}

/**
 * Full-Screen Width Vertical Expandable Suite Stack (Top-to-Bottom: Compact -> Advance -> Signature)
 * - Collapsed state: Full-width compact bar showing solely the suite Title & subtle expand hint
 * - Expanded state: Full-bleed image panel with Title on the Left and Description / Accessible <dl> Specs / CTA on the Right
 * - Tabs and Comparison table removed per design direction
 */
export function CabinsSection({ onSelectCabin }: CabinsSectionProps) {
  const [expandedId, setExpandedId] = useState<CabinClass["id"] | null>("signature");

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
      className="bg-[#103B32] pt-20 pb-0 text-[#F0F0EF] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="max-w-2xl">
          <h2
            id="cabins-heading"
            className="text-3xl font-light leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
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

      {/* Full-Screen Width Vertical Stack (Compact -> Advance -> Signature) */}
      <div className="mt-10 flex w-full flex-col border-y border-[#C5A24E]/25 sm:mt-12 lg:mt-14">
        {CABIN_CLASSES.map((cabin) => {
          const isOpen = cabin.id === expandedId;
          const iconSpecs = [
            { icon: Users, label: "Capacity", value: cabin.specs.capacity },
            { icon: BedDouble, label: "Sleeping", value: cabin.specs.bedConfig },
            { icon: Bath, label: "Washroom", value: cabin.specs.bathroom },
            { icon: Tv, label: "Suite Feature", value: cabin.specs.entertainment },
          ];

          if (!isOpen) {
            return (
              <div
                key={cabin.id}
                className="relative w-full border-b border-[#C5A24E]/20 bg-[#051814] last:border-b-0"
              >
                <button
                  type="button"
                  aria-expanded={false}
                  aria-controls={`cabin-panel-${cabin.id}`}
                  onClick={() => setExpandedId(cabin.id)}
                  className="group relative flex h-[108px] w-full items-center overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#C5A24E] cursor-pointer sm:h-[130px] lg:h-[145px]"
                >
                  <img
                    src={cabin.image}
                    alt={cabin.imageAlt}
                    width={1024}
                    height={684}
                    loading="lazy"
                    className="nusex-photo-grade absolute inset-0 h-full w-full object-cover object-center opacity-30 transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-50"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#051814]/90 via-[#051814]/65 to-[#051814]/85"
                  />
                  <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] transition-colors duration-200 group-hover:text-[#DFC378] sm:text-3xl lg:text-4xl">
                      {cabin.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0 items-center justify-center border border-[#C5A24E]/35 bg-[#092620]/60 text-[#C5A24E] transition-colors duration-200 group-hover:border-[#C5A24E] group-hover:bg-[#C5A24E] group-hover:text-[#051814]"
                    >
                      <Plus className="size-4" />
                    </span>
                  </div>
                </button>
              </div>
            );
          }

          return (
            <AnimatePresence key={cabin.id} mode="wait">
              <motion.article
                id={`cabin-panel-${cabin.id}`}
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="relative flex min-h-[480px] w-full items-center overflow-hidden border-b border-[#C5A24E]/45 bg-[#051814] last:border-b-0 sm:min-h-[540px] lg:min-h-[580px]"
              >
                <img
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  width={1024}
                  height={684}
                  loading="lazy"
                  className="nusex-photo-grade absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#051814]/95 via-[#051814]/72 to-[#051814]/45 lg:bg-gradient-to-r lg:from-[#051814]/92 lg:via-[#051814]/65 lg:to-[#051814]/92"
                />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                  {/* Top-Right Collapse Toggle */}
                  <button
                    type="button"
                    aria-expanded={true}
                    aria-label={`Collapse ${cabin.name} details`}
                    onClick={() => setExpandedId(null)}
                    className="absolute right-4 top-6 flex size-10 items-center justify-center border border-[#C5A24E]/45 bg-[#051814]/70 text-[#DFC378] transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814] focus-visible:outline-2 focus-visible:outline-[#C5A24E] cursor-pointer sm:right-6 sm:top-8 lg:right-8"
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>

                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
                    {/* Left: Suite Title */}
                    <div className="lg:col-span-5 pr-12 lg:pr-0">
                      <button
                        type="button"
                        aria-expanded={true}
                        onClick={() => setExpandedId(null)}
                        className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
                      >
                        <h3 className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#DFC378] transition-colors duration-200 group-hover:text-[#F0F0EF] sm:text-4xl lg:text-5xl">
                          {cabin.name}
                        </h3>
                        <DoubleGoldDivider className="mt-5 max-w-[160px]" />
                      </button>
                    </div>

                    {/* Right: Description, Accessible <dl> Specifications & CTA */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.08, ease: LUXURY_EASE }}
                      className="lg:col-span-7"
                    >
                      <p className="text-lg font-medium text-[#F0F0EF] sm:text-xl">
                        {cabin.tagline}
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D7E2DE] sm:text-base">
                        {cabin.description}
                      </p>

                      {/* Accessible Definition List Hierarchy (<dl> -> <div> -> <dt> + <dd>) */}
                      <dl className="mt-7 grid grid-cols-2 gap-5 border-y border-[#C5A24E]/30 py-5 sm:grid-cols-4 sm:gap-6">
                        {iconSpecs.map((spec) => {
                          const Icon = spec.icon;
                          return (
                            <div key={spec.label} className="min-w-0">
                              <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#9AB3AC]">
                                <Icon
                                  className="size-3.5 shrink-0 text-[#C5A24E]"
                                  aria-hidden="true"
                                />
                                <span>{spec.label}</span>
                              </dt>
                              <dd className="mt-1 text-sm font-medium text-[#F0F0EF]">
                                {spec.value}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>

                      <div className="mt-7">
                        <ReluxButton
                          variant="gold"
                          size="md"
                          onClick={() => handleEnquire(cabin)}
                          className="w-full justify-between sm:w-auto sm:min-w-[240px]"
                        >
                          <span>Enquire About This Cabin</span>
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </ReluxButton>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          );
        })}
      </div>
    </section>
  );
}
