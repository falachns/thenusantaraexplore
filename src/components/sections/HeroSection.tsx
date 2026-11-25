"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Compass, ShieldCheck, TrainFront } from "lucide-react";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

const HERO_HIGHLIGHTS = [
  {
    icon: TrainFront,
    label: "Java Scenic Corridors",
    detail: "Northern & Southern Rail Routes",
  },
  {
    icon: Compass,
    label: "Three Sleeper Classes",
    detail: "Compact · Advance · Signature",
  },
  {
    icon: ShieldCheck,
    label: "Cruise on Rails",
    detail: "Curated Open Trips & Charters",
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#051814]"
    >
      {/* Full-bleed dark, warm, golden corridor photograph */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-corridor.png"
          alt="Guest walking along the warmly illuminated Batik Kawung corridor inside The Nusantara Explorer luxury train"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="nusex-photo-grade h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051814]/92 via-[#092620]/75 to-[#092620]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051814]/95 via-transparent to-[#051814]/70"
        />
      </div>

      {/* Spacer for fixed header */}
      <div className="relative z-10 h-[72px] shrink-0" />

      {/* Main Hero Content: always opacity 1 on first paint, subtle compositor motion */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-block max-w-full">
            <img
              src="/brand/wordmark-stacked-gold.png"
              alt="The Nusantara Explorer"
              width={420}
              height={164}
              className="h-auto w-48 max-w-full object-contain sm:w-64 md:w-76"
            />
          </div>

          <DoubleGoldDivider className="mb-6 max-w-xs sm:max-w-sm" />

          <h1
            id="hero-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-normal leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-5xl lg:text-6xl"
          >
            An Extraordinary Journey Through Indonesia
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#E3ECE9] sm:text-lg">
            Kemewahan yang tenang, berakar pada budaya Nusantara.{" "}
            <span className="italic text-[#DFC378]">
              Quiet luxury rooted in Nusantara culture, crafted as Indonesia’s
              inaugural cruise on rails by PT Kereta Api Indonesia.
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#C5A24E] px-6 py-3 text-sm font-semibold tracking-wide text-[#051814] transition-colors duration-200 hover:bg-[#DFC378] sm:px-7"
            >
              Explore the Train
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#cabins"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#C5A24E]/75 bg-[#092620]/75 px-6 py-3 text-sm font-medium tracking-wide text-[#F0F0EF] transition-colors duration-200 hover:border-[#C5A24E] hover:bg-[#103B32] sm:px-7"
            >
              View Cabins
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-10 grid gap-4 border-t border-[#C5A24E]/35 pt-6 sm:grid-cols-3 lg:mt-14"
        >
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#C5A24E]/45 bg-[#103B32]/85 text-[#C5A24E]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#F0F0EF]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#D7E2DE]">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <KawungEdgeBand edge="bottom" density="dense" height={52} className="relative z-10" />
    </section>
  );
}
