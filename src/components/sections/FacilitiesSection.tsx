"use client";

import React from "react";
import { FACILITIES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxBadge } from "@/components/relux/Primitives";

/**
 * Facilities Showcase (InJourney Dewan Komisaris Layout Inspiration):
 * - Centered single-line dual-font section title
 * - Top: 1 reduced-height wide showcase card (matches mobile aspect on <sm)
 * - Bottom: 4 portrait cards across in a 4-column row
 * - Borderless cards (no stroke), unified Poppins title size, no subtitles
 */
export function FacilitiesSection() {
  const bottomFour = FACILITIES.slice(0, 4);
  const featuredTop = FACILITIES[4];

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="mx-auto max-w-4xl text-center">
          <h2
            id="facilities-heading"
            className="text-2xl font-light leading-[1.12] tracking-tight text-[#103B32] sm:text-4xl sm:leading-[1.15] lg:whitespace-nowrap lg:text-5xl lg:leading-[1.15]"
          >
            <span className="font-[family-name:var(--font-sans)] font-light">
              Every Space{" "}
            </span>
            <span className="font-[family-name:var(--font-display)] font-normal">
              Within the Train
            </span>
          </h2>
        </LuxuryReveal>

        <DoubleGoldDivider tone="green" className="mx-auto my-10 max-w-xs" />

        <div className="space-y-4 lg:space-y-5">
          {/* 1 Wide Featured Card on Top (same 3:4 card proportion on mobile, compact wide banner on tablet/desktop) */}
          {featuredTop && (
            <LuxuryReveal
              as="article"
              delay={0.05}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#092620] sm:aspect-auto sm:h-[260px] lg:h-[340px]"
            >
              <img
                src={featuredTop.image}
                alt={featuredTop.imageAlt}
                width={1024}
                height={684}
                loading="lazy"
                className="nusex-photo-grade h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {featuredTop.tbc && (
                <div className="absolute right-4 top-4 z-10 sm:right-5 sm:top-5">
                  <ReluxBadge tone="tbc">Specs TBC</ReluxBadge>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/90 via-[#051814]/20 via-40% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-[family-name:var(--font-sans)] text-lg font-medium tracking-tight text-[#F0F0EF]">
                  {featuredTop.name}
                </h3>
              </div>
            </LuxuryReveal>
          )}

          {/* 4 Portrait Cards Row Underneath */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {bottomFour.map((facility, idx) => (
              <LuxuryReveal
                key={facility.id}
                as="article"
                delay={0.08 + idx * 0.06}
                className="group relative aspect-[3/4] min-w-0 overflow-hidden rounded-none bg-[#092620]"
              >
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  width={768}
                  height={1024}
                  loading="lazy"
                  className="nusex-photo-grade h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/90 via-[#051814]/20 via-40% to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <h3 className="font-[family-name:var(--font-sans)] text-lg font-medium tracking-tight text-[#F0F0EF]">
                    {facility.name}
                  </h3>
                </div>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
