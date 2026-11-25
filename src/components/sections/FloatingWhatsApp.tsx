import React from "react";
import { MessageCircle } from "lucide-react";

/**
 * Floating WhatsApp Concierge Button (Fixes Audit #12 & Brief Page 8 requirement):
 * "Customers reach the team three ways: the Plan Your Journey button,
 * a floating WhatsApp button and the Contact page."
 */
export function FloatingWhatsApp() {
  return (
    <a
      href="#inquiry"
      aria-label="Contact Nusantara Explorer Concierge via WhatsApp or Inquiry"
      title="Concierge WhatsApp [Number TBC]. Click to Plan Your Journey"
      style={{
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
        right: "max(1.25rem, env(safe-area-inset-right))",
      }}
      className="fixed z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#C5A24E] bg-[#092620]/95 px-4 py-2.5 text-xs font-medium text-[#F0F0EF] shadow-lg backdrop-blur-md transition-colors duration-200 hover:bg-[#103B32] hover:text-[#DFC378] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E]"
    >
      <span className="flex size-7 items-center justify-center rounded-full bg-[#C5A24E] text-[#051814]">
        <MessageCircle className="size-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
