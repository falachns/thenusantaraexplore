import React from "react";
import { cn } from "@/lib/utils";

/**
 * Single Kawung motif unit: 4 diagonal almond/oval petals with inner dots + center hub dot.
 * Matches Key Visual Guideline Section 04 (Motif Kawung).
 */
export function KawungRosette({
  className,
  color = "#C5A24E",
  size = 20,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <g stroke={color} strokeWidth="1.5">
        <ellipse cx="20" cy="11.5" rx="3.8" ry="6.8" transform="rotate(-45 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.8" ry="6.8" transform="rotate(45 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.8" ry="6.8" transform="rotate(135 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.8" ry="6.8" transform="rotate(225 20 20)" />
      </g>
      <circle cx="14" cy="14" r="1.2" fill={color} />
      <circle cx="26" cy="14" r="1.2" fill={color} />
      <circle cx="14" cy="26" r="1.2" fill={color} />
      <circle cx="26" cy="26" r="1.2" fill={color} />
      <circle cx="20" cy="20" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Single Kawung motif unit SVG used at larger architectural scale on Hero edges.
 * Guideline Section 04: 4 diagonal oval petals + 4 inner dots + 1 center hub dot.
 */
function KawungSingleUnit({
  size = 112,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g stroke="#DFC378" strokeWidth="1.25" fill="#DFC378" fillOpacity="0.06">
        <ellipse cx="60" cy="32" rx="11.5" ry="22" transform="rotate(-45 60 60)" />
        <ellipse cx="60" cy="32" rx="11.5" ry="22" transform="rotate(45 60 60)" />
        <ellipse cx="60" cy="32" rx="11.5" ry="22" transform="rotate(135 60 60)" />
        <ellipse cx="60" cy="32" rx="11.5" ry="22" transform="rotate(225 60 60)" />
      </g>
      <circle cx="40" cy="40" r="2.2" fill="#DFC378" fillOpacity="0.88" />
      <circle cx="80" cy="40" r="2.2" fill="#DFC378" fillOpacity="0.88" />
      <circle cx="40" cy="80" r="2.2" fill="#DFC378" fillOpacity="0.88" />
      <circle cx="80" cy="80" r="2.2" fill="#DFC378" fillOpacity="0.88" />
      <circle cx="60" cy="60" r="3.8" fill="#C5A24E" fillOpacity="0.95" />
    </svg>
  );
}

/**
 * Hero Image Official "Satu Unit" Kawung Accent:
 * Uses the guideline's single Kawung unit (4 diagonal oval petals + inner dots + hub dot)
 * positioned strictly along the outer margins away from headline text and centered navbar wordmark.
 */
export function HeroBatikAccents({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Mobile subtle single Kawung unit anchored cleanly at top-right margin below header */}
      <div className="absolute right-4 top-24 opacity-60 sm:hidden">
        <KawungSingleUnit size={58} />
      </div>

      {/* Tablet & Desktop symmetrical single-unit Kawung accents anchored at outer left/right edges */}
      <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 opacity-55 sm:block md:left-6 md:opacity-65 lg:left-8">
        <KawungSingleUnit size={96} className="lg:size-[120px]" />
      </div>
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 opacity-55 sm:block md:right-6 md:opacity-65 lg:right-8">
        <KawungSingleUnit size={96} className="lg:size-[120px]" />
      </div>
    </div>
  );
}

/**
 * Corner Batik Kawung Ornament built from the same single-unit Kawung geometry,
 * used on the 4 corners of an architectural 0px frame.
 */
function KawungCornerOrnament({ className }: { className?: string }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none shrink-0", className)}
    >
      {/* Crisp 0px architectural corner bracket */}
      <path d="M1 43 V1 H43" stroke="#C5A24E" strokeWidth="1.25" />
      {/* Adapted Single-Unit Kawung Rosette nestled inside corner */}
      <g stroke="#103B32" strokeWidth="1.2" fill="#C5A24E" fillOpacity="0.16">
        <ellipse cx="20" cy="11.5" rx="3.5" ry="6.2" transform="rotate(-45 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.5" ry="6.2" transform="rotate(45 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.5" ry="6.2" transform="rotate(135 20 20)" />
        <ellipse cx="20" cy="11.5" rx="3.5" ry="6.2" transform="rotate(225 20 20)" />
      </g>
      <circle cx="14.5" cy="14.5" r="1.15" fill="#103B32" />
      <circle cx="25.5" cy="14.5" r="1.15" fill="#103B32" />
      <circle cx="14.5" cy="25.5" r="1.15" fill="#103B32" />
      <circle cx="25.5" cy="25.5" r="1.15" fill="#103B32" />
      <circle cx="20" cy="20" r="2.1" fill="#C5A24E" />
    </svg>
  );
}

/**
 * Subtle 0px Batik Corner Frame for architectural editorial sections.
 */
export function KawungCornerFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative border border-[#C5A24E]/35 px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16",
        className
      )}
    >
      <KawungCornerOrnament className="absolute -left-px -top-px" />
      <KawungCornerOrnament className="absolute -right-px -top-px rotate-90" />
      <KawungCornerOrnament className="absolute -bottom-px -right-px rotate-180" />
      <KawungCornerOrnament className="absolute -bottom-px -left-px -rotate-90" />
      {children}
    </div>
  );
}

/**
 * Key Visual Guideline Divider: Double gold line with optional Kawung rosette.
 */
export function DoubleGoldDivider({
  className,
  withRosette = true,
  tone = "gold",
}: {
  className?: string;
  withRosette?: boolean;
  tone?: "gold" | "green";
}) {
  const color = tone === "gold" ? "#C5A24E" : "#103B32";

  if (!withRosette) {
    return (
      <div aria-hidden="true" className={cn("flex flex-col gap-[3px]", className)}>
        <span className="block h-px w-full" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-75" style={{ backgroundColor: color }} />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={cn("flex items-center gap-3", className)}>
      <div className="flex flex-1 flex-col gap-[3px]">
        <span className="block h-px w-full opacity-85" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-45" style={{ backgroundColor: color }} />
      </div>
      <KawungRosette color={color} size={18} />
      <div className="flex flex-1 flex-col gap-[3px]">
        <span className="block h-px w-full opacity-85" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-45" style={{ backgroundColor: color }} />
      </div>
    </div>
  );
}

/**
 * Official Key Visual Kawung Edge Band:
 * Interlocking pointed-oval Kawung geometry with inner petal dots & hub dots,
 * placed strictly along one edge (top or bottom) and framed by a double gold line.
 * Supports the 3 official Key Visual densities: dense | medium | light.
 */
export function KawungEdgeBand({
  edge = "bottom",
  density = "dense",
  className,
  height = 58,
}: {
  edge?: "top" | "bottom";
  density?: "dense" | "medium" | "light";
  className?: string;
  height?: number;
}) {
  const patternId = `kawung-kv-${edge}-${density}`;

  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full overflow-hidden bg-[#0D332B]", className)}
      style={{ height }}
    >
      {edge === "bottom" && (
        <div className="absolute inset-x-0 top-0 z-10 flex flex-col gap-[3px]">
          <span className="block h-px w-full bg-[#C5A24E]" />
          <span className="block h-px w-full bg-[#C5A24E]/80" />
        </div>
      )}

      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="block">
        <defs>
          {density === "dense" && (
            <pattern id={patternId} width="48" height="48" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="#C5A24E" strokeOpacity="0.65" strokeWidth="1.15">
                <path d="M24 24 Q12 24 0 0 Q24 12 24 24 Z" />
                <path d="M24 24 Q24 12 48 0 Q36 24 24 24 Z" />
                <path d="M24 24 Q36 24 48 48 Q24 36 24 24 Z" />
                <path d="M24 24 Q24 36 0 48 Q12 24 24 24 Z" />
                <path d="M24 0 Q24 12 48 24" />
                <path d="M24 0 Q24 12 0 24" />
                <path d="M24 48 Q24 36 48 24" />
                <path d="M24 48 Q24 36 0 24" />
              </g>
              <circle cx="12" cy="12" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="36" cy="12" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="12" cy="36" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="36" cy="36" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="24" cy="24" r="2.4" fill="#C5A24E" fillOpacity="0.9" />
              <circle cx="0" cy="0" r="2.2" fill="#C5A24E" fillOpacity="0.85" />
              <circle cx="48" cy="0" r="2.2" fill="#C5A24E" fillOpacity="0.85" />
              <circle cx="0" cy="48" r="2.2" fill="#C5A24E" fillOpacity="0.85" />
              <circle cx="48" cy="48" r="2.2" fill="#C5A24E" fillOpacity="0.85" />
            </pattern>
          )}

          {density === "medium" && (
            <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
              <g transform="translate(16, 16)" stroke="#C5A24E" strokeOpacity="0.58" strokeWidth="1.1" fill="none">
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(135)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.6" fill="#C5A24E" />
              </g>
              <circle cx="48" cy="16" r="1.5" fill="#C5A24E" fillOpacity="0.5" />
              <circle cx="16" cy="48" r="1.5" fill="#C5A24E" fillOpacity="0.5" />
              <g transform="translate(48, 48)" stroke="#C5A24E" strokeOpacity="0.58" strokeWidth="1.1" fill="none">
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(135)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.6" fill="#C5A24E" />
              </g>
            </pattern>
          )}

          {density === "light" && (
            <pattern id={patternId} width="96" height="58" patternUnits="userSpaceOnUse">
              <g transform="translate(24, 29)" stroke="#C5A24E" strokeOpacity="0.48" strokeWidth="1.1" fill="none">
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(45)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(135)" />
                <ellipse cx="0" cy="-6.5" rx="2.8" ry="5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.5" fill="#C5A24E" />
              </g>
              <circle cx="72" cy="29" r="1.8" fill="#C5A24E" fillOpacity="0.45" />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {edge === "top" && (
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-[3px]">
          <span className="block h-px w-full bg-[#C5A24E]/80" />
          <span className="block h-px w-full bg-[#C5A24E]" />
        </div>
      )}
    </div>
  );
}
