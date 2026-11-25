import React from "react";
import { MessageCircle } from "lucide-react";

/**
 * Sticky Mobile CTA + Floating WhatsApp Concierge:
 * - Checklist #11: Clear sticky bottom action bar on mobile + floating WhatsApp pill on desktop
 */
export function FloatingWhatsApp() {
  return (
    <>
      {/* Sticky Mobile Action Bar (<640px) */}
      <div
        style={{
          paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))",
        }}
        className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[#C5A24E]/35 bg-[#051814]/95 px-4 pt-2.5 backdrop-blur-md sm:hidden"
      >
        <a
          href="#inquiry"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-none bg-[#C5A24E] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#051814] transition-colors duration-150 hover:bg-[#DFC378]"
        >
          Plan Your Journey
        </a>
        <a
          href="#inquiry"
          aria-label="Contact Nusantara Explorer Concierge via WhatsApp"
          title="Concierge WhatsApp [Number TBC]. Click to Plan Your Journey"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-none border border-[#C5A24E]/60 bg-[#092620] text-[#DFC378]"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
      </div>

      {/* Desktop / Tablet Floating WhatsApp Pill (>=640px) */}
      <a
        href="#inquiry"
        aria-label="Contact Nusantara Explorer Concierge via WhatsApp or Inquiry"
        title="Concierge WhatsApp [Number TBC]. Click to Plan Your Journey"
        style={{
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          right: "max(1.25rem, env(safe-area-inset-right))",
        }}
        className="fixed z-40 hidden min-h-12 items-center gap-2.5 rounded-none border border-[#C5A24E] bg-[#092620]/95 px-4 py-2.5 text-xs font-medium text-[#F0F0EF] shadow-lg backdrop-blur-md transition-colors duration-200 hover:bg-[#103B32] hover:text-[#DFC378] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E] sm:inline-flex"
      >
        <span className="flex size-7 items-center justify-center rounded-none bg-[#C5A24E] text-[#051814]">
          <MessageCircle className="size-4" aria-hidden="true" />
        </span>
        <span>WhatsApp Concierge</span>
      </a>
    </>
  );
}
