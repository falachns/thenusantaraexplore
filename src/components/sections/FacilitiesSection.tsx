"use client";

import React from "react";
import { FACILITIES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { ReluxBadge } from "@/components/relux/Primitives";

/**
 * Facilities Asymmetric Bento Showcase:
 * - Left: 2x2 grid of 4 onboard spaces
 * - Right: 1 large featured portrait showcase (without eyebrow text above Private Sleeper Cabins)
 */
export function FacilitiesSection() {
  const leftFour = FACILITIES.slice(0, 4);
  const featuredRight = FACILITIES[4];

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="max-w-xl">
          <h2
            id="facilities-heading"
            className="text-3xl leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
          >
            <span className="font-[family-name:var(--font-sans)] font-light">
              Every Space{" "}
            </span>
            <span className="font-[family-name:var(--font-display)] font-normal">
              Within the Train
            </span>
          </h2>
        </LuxuryReveal>

        <DoubleGoldDivider tone="green" className="my-10" />

        {/* Asymmetric 4 Left Boxes + 1 Large Right Feature */}
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* 4 Boxes Left (2x2) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {leftFour.map((facility, idx) => (
              <LuxuryReveal
                key={facility.id}
                as="article"
                delay={(idx % 2) * 0.08}
                className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-none border border-[#103B32]/15 bg-[#092620]"
              >
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="nusex-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/92 via-[#051814]/25 via-48% to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  {facility.subtitle && (
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#DFC378]">
                      {facility.subtitle}
                    </p>
                  )}
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-normal text-[#F0F0EF] sm:text-xl">
                    {facility.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#D7E2DE]">
                    {facility.keyBenefit}
                  </p>
                </div>
              </LuxuryReveal>
            ))}
          </div>

          {/* 1 Large Showcase Box Right */}
          {featuredRight && (
            <LuxuryReveal
              as="article"
              delay={0.14}
              className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-none border border-[#C5A24E]/45 bg-[#092620] lg:col-span-5 lg:aspect-auto lg:h-full"
            >
              <img
                src={featuredRight.image}
                alt={featuredRight.imageAlt}
                width={1024}
                height={684}
                loading="lazy"
                className="nusex-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {featuredRight.tbc && (
                <div className="absolute right-4 top-4 z-10">
                  <ReluxBadge tone="tbc">Specs TBC</ReluxBadge>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/92 via-[#051814]/25 via-45% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                {featuredRight.subtitle && (
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#DFC378]">
                    {featuredRight.subtitle}
                  </p>
                )}
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] sm:text-3xl">
                  {featuredRight.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#D7E2DE]">
                  {featuredRight.keyBenefit}
                </p>
              </div>
            </LuxuryReveal>
          )}
        </div>
      </div>
    </section>
  );
}
