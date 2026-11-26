"use client";

import React, { useEffect, useRef } from "react";
import { EXPERIENCE_SLIDES } from "@/data/nusantara";
import { DoubleGoldDivider, KawungCornerFrame } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";

/**
 * Unified Cultural Sanctuary + Life On Board Section (Louis Vuitton "Maison Creations" cadence):
 * 1. Framed architectural Paper-mode section with adapted Kawung Batik corner brackets
 * 2. Centered 2-font Title + 4x2 Portrait Grid (8 cards, tight-leading Poppins titles inside frame)
 * 3. Crystal-clear full-screen campaign motion video directly underneath (pauses off-screen)
 */
export function StoryExperienceSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    const section = videoSectionRef.current;
    if (!vid || !section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      vid.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Unified Story & 4x2 Gallery Selection Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#F9F4EC] py-16 text-[#103B32] sm:py-20 lg:py-24"
      >
        <span id="experience" className="sr-only" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <KawungCornerFrame>
            <LuxuryReveal className="mx-auto max-w-3xl text-center">
              <h2
                id="about-heading"
                className="text-3xl font-light leading-[1.12] tracking-tight text-[#103B32] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
              >
                <span className="font-[family-name:var(--font-sans)] font-light">
                  A Floating{" "}
                </span>
                <span className="font-[family-name:var(--font-display)] font-normal">
                  Cultural Sanctuary
                </span>
                <span className="font-[family-name:var(--font-sans)] font-light">
                  {" "}
                  Across Indonesia
                </span>
              </h2>
              <DoubleGoldDivider tone="green" className="mx-auto mt-6 max-w-xs" />
            </LuxuryReveal>

            {/* Louis Vuitton-inspired 4x2 Selection Grid (Compact-leading Poppins Title inside Image) */}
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051814]/88 via-[#051814]/18 via-40% to-transparent transition-opacity duration-300 group-hover:from-[#051814]/95"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 lg:p-5">
                    <h3 className="font-[family-name:var(--font-sans)] text-sm font-medium leading-[1.15] tracking-tight text-[#F0F0EF] sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                </LuxuryReveal>
              ))}
            </div>
          </KawungCornerFrame>
        </div>
      </section>

      {/* Pure Clear HD Full-Screen Editorial Campaign Video */}
      <section
        ref={videoSectionRef}
        aria-label="The Nusantara Explorer Campaign Film"
        className="relative h-[78dvh] min-h-[480px] w-full overflow-hidden bg-[#051814] sm:h-[85dvh] lg:h-dvh"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/lounge-piano.webp"
          aria-label="The Nusantara Explorer luxury train journey campaign film"
          className="h-full w-full object-cover object-center brightness-[1.08] contrast-[1.05] saturate-[1.03]"
        >
          <source src="/videos/hero-web.mp4?v=hd" type="video/mp4" />
        </video>
      </section>
    </>
  );
}
