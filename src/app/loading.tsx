import React from "react";
import { KawungRosette } from "@/components/brand/KawungPattern";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#092620] text-[#F0F0EF]"
    >
      <KawungRosette size={36} color="#C5A24E" className="animate-pulse" />
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#DFC378]">
        Loading…
      </p>
    </div>
  );
}
