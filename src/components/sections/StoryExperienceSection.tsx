"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EXPERIENCE_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { cn } from "@/lib/utils";

export function StoryExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = EXPERIENCE_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? EXPERIENCE_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === EXPERIENCE_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* Paper Mode (#F0F0EF) Editorial Story Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#F0F0EF] py-20 text-[#103B32] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0.92, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="min-w-0 lg:col-span-6"
            >
              <img
                src="/brand/wordmark-green.png"
                alt="The Nusantara Explorer"
                width={360}
                height={27}
                className="mb-6 h-5 w-auto max-w-full object-contain sm:h-6"
              />
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
              >
                A Floating Cultural Sanctuary Across Java
              </h2>
              <DoubleGoldDivider tone="green" className="my-6 max-w-xs" />
              <p className="text-base leading-relaxed text-[#445E58] sm:text-lg">
                The Nusantara Explorer invites you to experience the breathtaking
                beauty of Indonesia through refined comfort, warm hospitality,
                and unforgettable moments along the journey, without ever
                checking in and out of hotels.
              </p>
              <p className="mt-4 text-sm italic leading-relaxed text-[#445E58]">
                Hand-crafted by PT KAI engineers at Balai Yasa Surabaya Gubeng,
                every carriage harmonizes Javanese Batik Kawung geometry,
                Wayang Gunungan metalwork, and contemporary sleeper serenity.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#cabins"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
                >
                  View Cabins
                </a>
                <a
                  href="#journey"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#103B32]/35 px-6 py-2.5 text-sm font-medium text-[#103B32] transition-colors duration-150 hover:border-[#103B32] hover:bg-[#103B32]/8"
                >
                  Explore Corridors
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.92, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="min-w-0 lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#103B32]/15 bg-[#092620]">
                <img
                  src="/images/cabin-signature.png"
                  alt="Signature Class suite featuring Batik Kawung upholstery and glowing Wayang Gunungan headboard"
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="nusex-photo-grade aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#C5A24E]/35 bg-[#092620] px-6 py-4 text-[#F0F0EF]">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                    Balai Yasa Surabaya Gubeng Craftsmanship
                  </p>
                  <p className="mt-1 text-sm text-[#D7E2DE]">
                    Custom Batik Kawung textiles, carved teak dining accents, and
                    brass filigree forged in Indonesia.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* On-Board Experience Interactive Carousel */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="experience-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
              >
                Life On Board the Train
              </h2>
              <p className="mt-3 text-base text-[#D7E2DE]">
                From the golden corridor to the live Clavinova piano lounge and
                Grand Restaurant, every carriage tells a chapter of Indonesian
                artistry.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tabular-nums tracking-widest text-[#DFC378]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(EXPERIENCE_SLIDES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous onboard experience"
                className="inline-flex size-11 items-center justify-center rounded-full border border-[#C5A24E]/50 text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#C5A24E]/15 cursor-pointer"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next onboard experience"
                className="inline-flex size-11 items-center justify-center rounded-full border border-[#C5A24E]/50 text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#C5A24E]/15 cursor-pointer"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="On-board experience chapters"
            className="mt-8 flex flex-wrap gap-2 border-b border-[#C5A24E]/25 pb-5"
          >
            {EXPERIENCE_SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "min-h-10 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer",
                    selected
                      ? "bg-[#C5A24E] text-[#051814]"
                      : "border border-[#C5A24E]/30 text-[#D7E2DE] hover:border-[#C5A24E] hover:text-[#F0F0EF]"
                  )}
                >
                  {slide.tag}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              role="tabpanel"
              aria-live="polite"
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="min-w-0 overflow-hidden rounded-2xl border border-[#C5A24E]/35 bg-[#092620] lg:col-span-7">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  width={1024}
                  height={683}
                  className="nusex-photo-grade aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="min-w-0 lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                  {activeSlide.tag}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] sm:text-3xl">
                  {activeSlide.titleId}
                </h3>
                <p className="mt-1 text-sm italic text-[#DFC378]">
                  {activeSlide.titleEn}
                </p>
                <DoubleGoldDivider className="my-5 max-w-[200px]" />
                <p className="text-base leading-relaxed text-[#D7E2DE]">
                  {activeSlide.description}
                </p>
                <div className="mt-7">
                  <a
                    href="#inquiry"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#C5A24E]/65 px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#C5A24E]/15"
                  >
                    Plan Your Journey
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
