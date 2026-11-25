import React from "react";
import { FACILITIES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { ReluxBadge } from "@/components/relux/Primitives";

/**
 * Facilities & On-Board Spaces (Fixes Audit #11):
 * - No longer duplicates Compact/Advance/Signature cabins
 * - One card per facility with Name, Short Description, and Key Benefit line (Brief Page 7)
 * - Uses Paper Mode (#F0F0EF) for visual pacing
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
          <div className="max-w-2xl">
            <h2
              id="facilities-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
            >
              Every Space Within the Train
            </h2>
            <p className="mt-3 text-base text-[#445E58]">
              Thoughtfully arranged carriages connecting private rest, fine
              gastronomy, live piano evenings, and modern onboard engineering.
            </p>
          </div>
          <a
            href="#inquiry"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
          >
            Plan Your Journey
          </a>
        </div>

        <DoubleGoldDivider tone="green" className="my-10" />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility) => (
            <article
              key={facility.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#103B32]/15 bg-white"
            >
              <div className="relative overflow-hidden bg-[#092620]">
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

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-medium uppercase tracking-widest text-[#9C7D34]">
                  {facility.subtitle}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-normal text-[#103B32]">
                  {facility.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#445E58]">
                  {facility.description}
                </p>

                {/* Key Benefit line required by Brief Page 7 */}
                <div className="mt-auto pt-5">
                  <div className="border-t border-[#103B32]/12 pt-3.5">
                    <p className="text-xs font-medium text-[#103B32]">
                      <span className="mr-1.5 text-[#9C7D34]" aria-hidden="true">
                        ✦
                      </span>
                      {facility.keyBenefit}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
