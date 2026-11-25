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
        <span className="block h-px w-full opacity-80" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-45" style={{ backgroundColor: color }} />
      </div>
      <KawungRosette color={color} size={18} />
      <div className="flex flex-1 flex-col gap-[3px]">
        <span className="block h-px w-full opacity-80" style={{ backgroundColor: color }} />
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
              {/* Official Key Visual interlocking almond petals (vesica piscis) */}
              <g fill="none" stroke="#C5A24E" strokeOpacity="0.65" strokeWidth="1.15">
                {/* 4 petals radiating from tile center (24,24) to corners */}
                <path d="M24 24 Q12 24 0 0 Q24 12 24 24 Z" />
                <path d="M24 24 Q24 12 48 0 Q36 24 24 24 Z" />
                <path d="M24 24 Q36 24 48 48 Q24 36 24 24 Z" />
                <path d="M24 24 Q24 36 0 48 Q12 24 24 24 Z" />
                {/* Half-petals at edges for seamless cross-tile lattice */}
                <path d="M24 0 Q24 12 48 24" />
                <path d="M24 0 Q24 12 0 24" />
                <path d="M24 48 Q24 36 48 24" />
                <path d="M24 48 Q24 36 0 24" />
              </g>
              {/* Inner petal dots */}
              <circle cx="12" cy="12" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="36" cy="12" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="12" cy="36" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              <circle cx="36" cy="36" r="1.45" fill="#C5A24E" fillOpacity="0.72" />
              {/* Center & corner junction hub dots */}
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
