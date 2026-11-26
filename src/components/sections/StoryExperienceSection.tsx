"use client";

import React from "react";
import { EXPERIENCE_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";

export function StoryExperienceSection() {
  const marqueeCards = [...EXPERIENCE_SLIDES, ...EXPERIENCE_SLIDES];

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
            <LuxuryReveal className="min-w-0 lg:col-span-6">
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
                Crafted by PT KAI engineers at Balai Yasa Surabaya Gubeng, The
                Nusantara Explorer unites Batik Kawung heritage with effortless
                rail travel across Indonesia.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#cabins"
                  className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#092620]"
                >
                  View Cabins
                </a>
                <a
                  href="#journey"
                  className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#103B32]/35 px-6 py-2.5 text-sm font-medium text-[#103B32] transition-colors duration-150 hover:border-[#103B32] hover:bg-[#103B32]/8"
                >
                  Explore Corridors
                </a>
              </div>
            </LuxuryReveal>

            <LuxuryReveal delay={0.12} className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-none border border-[#103B32]/20 bg-[#092620]">
                <img
                  src="/images/cabin-signature.webp"
                  alt="Signature Class suite featuring Batik Kawung upholstery and glowing Wayang Gunungan headboard"
                  width={769}
                  height={1024}
                  loading="lazy"
                  className="nusex-photo-grade aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#445E58]">
                Balai Yasa Surabaya Gubeng · Custom Batik Kawung &amp; Brass Craft
              </p>
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* On-Board Experience Continuous Left-Gliding Card Marquee (pause + zoom on hover) */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="overflow-hidden bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LuxuryReveal className="max-w-2xl">
            <h2
              id="experience-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
            >
              Life On Board the Train
            </h2>
            <DoubleGoldDivider className="mt-6 max-w-xs" />
          </LuxuryReveal>
        </div>

        <LuxuryReveal delay={0.1} className="nusex-marquee-wrap relative mt-12 w-full overflow-hidden">
          <div className="nusex-marquee-track gap-6 pl-4 sm:gap-8 sm:pl-6 lg:pl-8">
            {marqueeCards.map((slide, idx) => {
              const isClone = idx >= EXPERIENCE_SLIDES.length;
              return (
                <article
                  key={`${slide.id}-${idx}`}
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : 0}
                  className="group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-none border border-[#C5A24E]/35 bg-[#092620] transition-colors duration-300 hover:border-[#C5A24E] focus-visible:outline-2 focus-visible:outline-[#C5A24E] sm:w-[340px] md:w-[360px] lg:w-[400px]"
                >
                  <div className="overflow-hidden bg-[#051814]">
                    <img
                      src={slide.image}
                      alt={isClone ? "" : slide.alt}
                      width={1024}
                      height={683}
                      loading={isClone ? "lazy" : "eager"}
                      className="nusex-photo-grade aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#F0F0EF] sm:text-2xl">
                      {slide.title}
                    </h3>
                    <p className="mt-1.5 text-sm italic text-[#DFC378]">
                      {slide.subtitle}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </LuxuryReveal>
      </section>
    </>
  );
}
