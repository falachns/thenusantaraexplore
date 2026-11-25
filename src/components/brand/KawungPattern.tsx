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
 * Hero Image Batik Kawung Filigree Overlay:
 * Inspired by InJourney's edge-hugging batik ornaments combined with KAI's Kawung petals,
 * framed cleanly along the left and right outer margins of the hero slide imagery.
 */
export function HeroBatikAccents({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Left Edge Kawung Batik Wing */}
      <svg
        width="136"
        height="340"
        viewBox="0 0 136 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-0 top-1/2 hidden -translate-y-1/2 opacity-65 sm:block md:opacity-75"
      >
        {/* Sculpted Half-Kawung Petals (InJourney-inspired calligraphic batik arc + KAI gold dots) */}
        <g stroke="#DFC378" strokeWidth="1.2">
          <path
            d="M0 44 C48 44 76 74 76 116 C36 116 0 88 0 44 Z"
            fill="#F0F0EF"
            fillOpacity="0.06"
          />
          <path
            d="M0 170 C48 170 76 140 76 98 C36 98 0 126 0 170 Z"
            fill="#DFC378"
            fillOpacity="0.08"
          />
          <path
            d="M0 170 C48 170 76 200 76 242 C36 242 0 214 0 170 Z"
            fill="#F0F0EF"
            fillOpacity="0.06"
          />
          <path
            d="M0 296 C48 296 76 266 76 224 C36 224 0 252 0 296 Z"
            fill="#DFC378"
            fillOpacity="0.08"
          />
          {/* Extending interlocking outer petal */}
          <path d="M44 170 C74 140 104 140 124 170 C104 200 74 200 44 170 Z" />
          <path d="M18 107 C44 107 62 124 62 148" strokeOpacity="0.5" />
          <path d="M18 233 C44 233 62 216 62 192" strokeOpacity="0.5" />
        </g>
        <circle cx="38" cy="80" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="134" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="206" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="260" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="84" cy="170" r="2.5" fill="#DFC378" fillOpacity="0.95" />
        <circle cx="0" cy="170" r="3" fill="#C5A24E" />
      </svg>

      {/* Right Edge Symmetrical Kawung Batik Wing */}
      <svg
        width="136"
        height="340"
        viewBox="0 0 136 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-0 top-1/2 hidden -translate-y-1/2 -scale-x-100 opacity-65 sm:block md:opacity-75"
      >
        <g stroke="#DFC378" strokeWidth="1.2">
          <path
            d="M0 44 C48 44 76 74 76 116 C36 116 0 88 0 44 Z"
            fill="#F0F0EF"
            fillOpacity="0.06"
          />
          <path
            d="M0 170 C48 170 76 140 76 98 C36 98 0 126 0 170 Z"
            fill="#DFC378"
            fillOpacity="0.08"
          />
          <path
            d="M0 170 C48 170 76 200 76 242 C36 242 0 214 0 170 Z"
            fill="#F0F0EF"
            fillOpacity="0.06"
          />
          <path
            d="M0 296 C48 296 76 266 76 224 C36 224 0 252 0 296 Z"
            fill="#DFC378"
            fillOpacity="0.08"
          />
          <path d="M44 170 C74 140 104 140 124 170 C104 200 74 200 44 170 Z" />
          <path d="M18 107 C44 107 62 124 62 148" strokeOpacity="0.5" />
          <path d="M18 233 C44 233 62 216 62 192" strokeOpacity="0.5" />
        </g>
        <circle cx="38" cy="80" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="134" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="206" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="38" cy="260" r="2" fill="#DFC378" fillOpacity="0.85" />
        <circle cx="84" cy="170" r="2.5" fill="#DFC378" fillOpacity="0.95" />
        <circle cx="0" cy="170" r="3" fill="#C5A24E" />
      </svg>

      {/* Architectural 0px Batik Corner Framing Hairlines */}
      <div className="pointer-events-none absolute inset-x-4 bottom-20 top-24 border-x border-[#C5A24E]/20 sm:inset-x-8" />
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
