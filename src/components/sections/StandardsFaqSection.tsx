"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { BRAND_PILLARS, FAQ_ITEMS } from "@/data/nusantara";
import { DoubleGoldDivider, KawungRosette } from "@/components/brand/KawungPattern";
import { cn } from "@/lib/utils";

/**
 * Heritage Standards + FAQ Section (Fixes Audit #2 & #3):
 * - Replaces fabricated "250+ guest reviews" & Bobby Rasyidin lodge text with
 *   authentic Key Visual Nuansa pillars & Balai Yasa craftsmanship
 * - Replaces Lorem Ipsum FAQ with all 5 Business Requirements topics
 */
export function StandardsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Brand Craft & Heritage (Honest replacement for fabricated reviews) */}
      <section
        aria-labelledby="standards-heading"
        className="border-t border-[#C5A24E]/25 bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="standards-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl"
              >
                Crafted for Inaugural Voyages
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#D7E2DE]">
                Launching for commercial voyages in late 2026, every coach is
                built around five cultural hospitality commitments rather than
                borrowed hotel templates.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                PT Kereta Api Indonesia · Balai Yasa Surabaya Gubeng
              </p>
              <p className="mt-1 text-xs italic text-[#C7D4cf]">
                Guest testimonials will be published following our inaugural
                season.
              </p>
            </div>
          </div>

          <DoubleGoldDivider className="my-10" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-[#C5A24E]/30 bg-[#092620]/75 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#C5A24E]">
                    {pillar.wordId}
                  </span>
                  <KawungRosette size={16} color="#C5A24E" />
                </div>
                <p className="mt-0.5 text-xs italic text-[#DFC378]">
                  {pillar.wordEn}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#D7E2DE]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paper Mode (#F0F0EF) FAQ Section (Fixes Audit #3 Lorem Ipsum) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2
                id="faq-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
              >
                Good to Know, Before You Go
              </h2>
              <DoubleGoldDivider tone="green" className="my-6 max-w-xs" />
              <p className="text-base leading-relaxed text-[#445E58]">
                Everything you need to know about our inquiry process, cabin
                tiers, onboard dining, and charter planning. For bespoke
                requests, our team is ready to assist.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#inquiry"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
                >
                  Talk to Our Team
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#103B32]/15 border-y border-[#103B32]/15 lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-2">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left text-base font-medium text-[#103B32] transition-colors duration-150 hover:text-[#9C7D34] cursor-pointer sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full border border-[#103B32]/25 text-[#103B32] transition-colors duration-150",
                            isOpen && "border-[#103B32] bg-[#103B32] text-[#F0F0EF]"
                          )}
                        >
                          {isOpen ? (
                            <Minus className="size-4" />
                          ) : (
                            <Plus className="size-4" />
                          )}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${item.id}`}
                      hidden={!isOpen}
                      className="pb-4 pr-10 text-sm leading-relaxed text-[#445E58] sm:text-base"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
