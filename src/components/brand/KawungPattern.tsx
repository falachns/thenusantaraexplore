import React from "react";
import { cn } from "@/lib/utils";

/**
 * Single Kawung motif unit: 4 oval petals + 1 center dot
 * Faithful to Key Visual Guideline Section 04 (Motif Kawung).
 */
export function KawungRosette({
  className,
  color = "#C5A24E",
  size = 22,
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
        <ellipse
          cx="20"
          cy="11"
          rx="4.2"
          ry="7.5"
          transform="rotate(-45 20 20)"
        />
        <ellipse
          cx="20"
          cy="11"
          rx="4.2"
          ry="7.5"
          transform="rotate(45 20 20)"
        />
        <ellipse
          cx="20"
          cy="11"
          rx="4.2"
          ry="7.5"
          transform="rotate(135 20 20)"
        />
        <ellipse
          cx="20"
          cy="11"
          rx="4.2"
          ry="7.5"
          transform="rotate(225 20 20)"
        />
      </g>
      <circle cx="20" cy="20" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Key Visual Guideline Divider: Double gold line with optional Kawung rosette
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
      <div
        aria-hidden="true"
        className={cn("flex flex-col gap-[3px]", className)}
      >
        <span className="block h-px w-full" style={{ backgroundColor: color }} />
        <span className="block h-px w-full" style={{ backgroundColor: color }} />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3", className)}
    >
      <div className="flex flex-1 flex-col gap-[3px]">
        <span className="block h-px w-full opacity-75" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-45" style={{ backgroundColor: color }} />
      </div>
      <KawungRosette color={color} size={18} />
      <div className="flex flex-1 flex-col gap-[3px]">
        <span className="block h-px w-full opacity-75" style={{ backgroundColor: color }} />
        <span className="block h-px w-full opacity-45" style={{ backgroundColor: color }} />
      </div>
    </div>
  );
}

/**
 * Edge Band Kawung Pattern:
 * Placed strictly along one edge (top or bottom), framed by a double gold line.
 * Supports the 3 official Key Visual densities: dense | medium | light.
 * Never placed behind text, logos, or QR codes.
 */
export function KawungEdgeBand({
  edge = "bottom",
  density = "dense",
  className,
  height = 56,
}: {
  edge?: "top" | "bottom";
  density?: "dense" | "medium" | "light";
  className?: string;
  height?: number;
}) {
  const patternId = `kawung-${edge}-${density}`;

  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full overflow-hidden bg-[#092620]", className)}
      style={{ height }}
    >
      {edge === "bottom" && (
        <div className="absolute inset-x-0 top-0 z-10 flex flex-col gap-[3px]">
          <span className="block h-px w-full bg-[#C5A24E]" />
          <span className="block h-px w-full bg-[#C5A24E]/80" />
        </div>
      )}

      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="block"
      >
        <defs>
          {density === "dense" && (
            <pattern
              id={patternId}
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              {/* Interlocking traditional Kawung geometry */}
              <circle
                cx="0"
                cy="0"
                r="28"
                fill="none"
                stroke="#C5A24E"
                strokeOpacity="0.58"
                strokeWidth="1.15"
              />
              <circle
                cx="56"
                cy="0"
                r="28"
                fill="none"
                stroke="#C5A24E"
                strokeOpacity="0.58"
                strokeWidth="1.15"
              />
              <circle
                cx="0"
                cy="56"
                r="28"
                fill="none"
                stroke="#C5A24E"
                strokeOpacity="0.58"
                strokeWidth="1.15"
              />
              <circle
                cx="56"
                cy="56"
                r="28"
                fill="none"
                stroke="#C5A24E"
                strokeOpacity="0.58"
                strokeWidth="1.15"
              />
              <circle
                cx="28"
                cy="28"
                r="28"
                fill="none"
                stroke="#C5A24E"
                strokeOpacity="0.58"
                strokeWidth="1.15"
              />
              {/* Petal inner dots */}
              <circle cx="28" cy="12" r="1.6" fill="#C5A24E" fillOpacity="0.7" />
              <circle cx="28" cy="44" r="1.6" fill="#C5A24E" fillOpacity="0.7" />
              <circle cx="12" cy="28" r="1.6" fill="#C5A24E" fillOpacity="0.7" />
              <circle cx="44" cy="28" r="1.6" fill="#C5A24E" fillOpacity="0.7" />
              {/* Center hub */}
              <circle cx="28" cy="28" r="2.6" fill="#C5A24E" fillOpacity="0.85" />
              <circle cx="0" cy="0" r="2.2" fill="#C5A24E" fillOpacity="0.8" />
              <circle cx="56" cy="0" r="2.2" fill="#C5A24E" fillOpacity="0.8" />
              <circle cx="0" cy="56" r="2.2" fill="#C5A24E" fillOpacity="0.8" />
              <circle cx="56" cy="56" r="2.2" fill="#C5A24E" fillOpacity="0.8" />
            </pattern>
          )}

          {density === "medium" && (
            <pattern
              id={patternId}
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <g
                transform="translate(18, 18)"
                stroke="#C5A24E"
                strokeOpacity="0.55"
                strokeWidth="1.1"
                fill="none"
              >
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(135)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.6" fill="#C5A24E" />
              </g>
              <circle cx="54" cy="18" r="1.6" fill="#C5A24E" fillOpacity="0.5" />
              <circle cx="18" cy="54" r="1.6" fill="#C5A24E" fillOpacity="0.5" />
              <g
                transform="translate(54, 54)"
                stroke="#C5A24E"
                strokeOpacity="0.55"
                strokeWidth="1.1"
                fill="none"
              >
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(135)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.6" fill="#C5A24E" />
              </g>
            </pattern>
          )}

          {density === "light" && (
            <pattern
              id={patternId}
              width="96"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <g
                transform="translate(24, 28)"
                stroke="#C5A24E"
                strokeOpacity="0.45"
                strokeWidth="1.1"
                fill="none"
              >
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(-45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(45)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(135)" />
                <ellipse cx="0" cy="-7" rx="3" ry="5.5" transform="rotate(225)" />
                <circle cx="0" cy="0" r="1.5" fill="#C5A24E" />
              </g>
              <circle cx="72" cy="28" r="1.8" fill="#C5A24E" fillOpacity="0.45" />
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
