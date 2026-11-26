"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { EXPERIENCE_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider, KawungCornerFrame } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";

/**
 * Unified Cultural Sanctuary + Life On Board Section (Louis Vuitton "Maison Creations" cadence):
 * 1. Framed architectural Paper-mode section with adapted Kawung Batik corner brackets
 * 2. Centered Title + 4x2 Portrait Grid (8 cards, title integrated cleanly inside image)
 * 3. Full-bleed, full-viewport (100dvh) campaign motion video directly underneath
 */
export function StoryExperienceSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
      setPaused(true);
    }
  }, []);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <>
      {/* Unified Story & 4x2 Gallery Selection Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#F0F0EF] py-16 text-[#103B32] sm:py-20 lg:py-24"
      >
        <span id="experience" className="sr-only" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <KawungCornerFrame>
            <LuxuryReveal className="mx-auto max-w-2xl text-center">
              <img
                src="/brand/wordmark-green.png"
                alt="The Nusantara Explorer"
                width={360}
                height={27}
                className="mx-auto mb-5 h-5 w-auto max-w-full object-contain sm:h-6"
              />
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#103B32] sm:text-4xl lg:text-5xl"
              >
                A Floating Cultural Sanctuary Across Java
              </h2>
              <DoubleGoldDivider tone="green" className="mx-auto my-5 max-w-xs" />
              <p className="text-sm leading-relaxed text-[#445E58] sm:text-base">
                Life on board The Nusantara Explorer, hand-crafted at Balai Yasa
                Surabaya Gubeng.
              </p>
            </LuxuryReveal>

            {/* Louis Vuitton-inspired 4x2 Selection Grid (Title inside Image Frame) */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:mt-12 lg:gap-5">
              {EXPERIENCE_SLIDES.map((item, idx) => (
                <LuxuryReveal
                  key={item.id}
                  as="article"
                  delay={(idx % 4) * 0.08}
                  className="group relative aspect-[3/4] min-w-0 overflow-hidden rounded-none border border-[#103B32]/15 bg-[#092620]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={1066}
                    loading={idx < 4 ? "eager" : "lazy"}
                    className="nusex-photo-grade h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/90 via-[#051814]/20 via-42% to-transparent transition-opacity duration-300 group-hover:from-[#051814]/95"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 lg:p-5">
                    <span
                      aria-hidden="true"
                      className="mb-2 block h-px w-6 bg-[#C5A24E] transition-[width] duration-500 ease-out group-hover:w-10"
                    />
                    <h3 className="font-[family-name:var(--font-display)] text-base font-normal leading-snug text-[#F0F0EF] sm:text-lg lg:text-xl">
                      {item.title}
                    </h3>
                  </div>
                </LuxuryReveal>
              ))}
            </div>
          </KawungCornerFrame>
        </div>
      </section>

      {/* Full-Screen Editorial Campaign Video Directly Below Gallery (LV Campaign Film Pattern) */}
      <section
        aria-label="The Nusantara Explorer Campaign Film"
        className="relative h-[78dvh] min-h-[480px] w-full overflow-hidden bg-[#051814] sm:h-[85dvh] lg:h-dvh"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/lounge-piano.webp"
          aria-label="The Nusantara Explorer luxury train journey campaign film"
          className="h-full w-full object-cover object-center brightness-[1.05] contrast-[1.04]"
        >
          <source src="/videos/hero-web.mp4" type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/80 via-transparent via-35% to-[#051814]/25"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#DFC378]">
              Life In Motion · Java Heritage Spine
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] sm:text-3xl">
              Crafted for Unhurried Passage
            </p>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? "Play campaign film" : "Pause campaign film"}
            className="pointer-events-auto inline-flex size-10 shrink-0 items-center justify-center rounded-none border border-[#C5A24E]/65 bg-[#051814]/70 text-[#DFC378] backdrop-blur-xs transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#103B32] cursor-pointer"
          >
            {paused ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </section>
    </>
  );
}
