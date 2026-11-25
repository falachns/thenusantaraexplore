import React from "react";
import { FACILITIES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { ReluxBadge } from "@/components/relux/Primitives";

/**
 * Facilities & On-Board Spaces (Fixes Audit #11 + Key Visual: concise copy, fewer boxes)
 */
export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2
              id="facilities-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
            >
              Every Space Within the Train
            </h2>
          </div>
          <a
            href="#inquiry"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
          >
            Plan Your Journey
          </a>
        </div>

        <DoubleGoldDivider tone="green" className="my-10" />

        {/* Clean editorial grid: photo + title + single key-benefit line (replaces boxed cards) */}
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility) => (
            <article key={facility.id} className="flex min-w-0 flex-col">
              <div className="relative overflow-hidden rounded-2xl bg-[#092620]">
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  width={800}
                  height={533}
                  loading="lazy"
                  className="nusex-photo-grade aspect-[16/10] w-full object-cover"
                />
                {facility.tbc && (
                  <div className="absolute right-3 top-3">
                    <ReluxBadge tone="tbc">Specs TBC</ReluxBadge>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <p className="text-[11px] font-medium uppercase tracking-widest text-[#9C7D34]">
                  {facility.subtitle}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-normal text-[#103B32]">
                  {facility.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#445E58]">
                  {facility.keyBenefit}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
