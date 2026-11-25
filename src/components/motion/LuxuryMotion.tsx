"use client";

import React from "react";
import { motion } from "motion/react";

/**
 * Editorial luxury easing curve inspired by Louis Vuitton flagship pacing:
 * deliberate, fluid departure with a long weightless settle.
 */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface LuxuryRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  as?: "div" | "article" | "section";
}

export function LuxuryReveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.95,
  as = "div",
}: LuxuryRevealProps) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}
