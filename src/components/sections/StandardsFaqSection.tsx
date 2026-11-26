"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LUXURY_EASE, LuxuryReveal } from "@/components/motion/LuxuryMotion";

/**
 * Paper Mode (#F0F0EF) FAQ Accordion Section (boxless +/- icons & smooth expand/collapse)
 */
export function StandardsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
    >
      <LuxuryReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <h2
              id="faq-heading"
              className="text-3xl font-light leading-[1.12] tracking-tight text-[#103B32] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
            >
              <span className="font-[family-name:var(--font-sans)] font-light">
                Essential Inquiries,{" "}
              </span>
              <span className="font-[family-name:var(--font-display)] font-normal">
                Before You Embark
              </span>
            </h2>
            <DoubleGoldDivider tone="green" className="my-6 max-w-xs" />
            <p className="text-base leading-relaxed text-[#445E58]">
              Concise answers on inquiries, corridors, cabin tiers, and
              onboard policies.
            </p>
            <div className="mt-7">
              <a
                href="#inquiry"
                className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
              >
                Talk to Our Team
              </a>
            </div>
          </div>

          <div className="min-w-0 divide-y divide-[#103B32]/15 border-y border-[#103B32]/15 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1.5">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-12 w-full items-center justify-between gap-4 py-3.5 text-left text-base font-medium text-[#103B32] transition-colors duration-150 hover:text-[#9C7D34] cursor-pointer sm:text-lg"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 pl-2 text-[#103B32] transition-transform duration-300"
                      >
                        {isOpen ? (
                          <Minus className="size-4 stroke-[1.75]" />
                        ) : (
                          <Plus className="size-4 stroke-[1.75]" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: { duration: 0.42, ease: LUXURY_EASE },
                            opacity: { duration: 0.3, delay: 0.08, ease: LUXURY_EASE },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.34, ease: LUXURY_EASE },
                            opacity: { duration: 0.2, ease: LUXURY_EASE },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 pr-8 text-sm leading-relaxed text-[#445E58] sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </LuxuryReveal>
    </section>
  );
}
