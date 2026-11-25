"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/nusantara";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || mobileOpen
          ? "border-b border-[#C5A24E]/25 bg-[#092620]/95 backdrop-blur-md"
          : "border-b border-[#C5A24E]/15 bg-[#051814]/70 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* Official KAI Logo + Official Wordmark */}
        <a
          href="#top"
          aria-label="KAI The Nusantara Explorer: Back to top"
          className="flex shrink-0 items-center gap-3 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
        >
          <img
            src="/brand/kai-logo-white.png"
            alt="KAI"
            width={52}
            height={23}
            className="h-5 w-auto object-contain sm:h-6"
          />
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[#C5A24E]/45 sm:block"
          />
          <img
            src="/brand/wordmark-gold.png"
            alt="The Nusantara Explorer"
            width={240}
            height={18}
            className="hidden h-3.5 w-auto object-contain sm:block lg:h-4"
          />
        </a>

        {/* Visible Desktop Navigation (Fixes Audit #9: no desktop hamburger!) */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-medium uppercase tracking-widest text-[#F0F0EF]/90 transition-colors duration-150 hover:text-[#DFC378] focus-visible:text-[#DFC378]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Primary Header CTA: Exact Brief Wording "Plan Your Journey" */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#inquiry"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#C5A24E] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#051814] transition-colors duration-150 hover:bg-[#DFC378] sm:px-5 sm:text-xs"
          >
            Plan Your Journey
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[#C5A24E]/35 text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#C5A24E]/10 lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-[#C5A24E]/20 bg-[#092620] px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#C5A24E]/15 pb-3">
            <img
              src="/brand/wordmark-gold.png"
              alt="The Nusantara Explorer"
              width={210}
              height={16}
              className="h-3.5 w-auto object-contain"
            />
          </div>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:bg-[#103B32] hover:text-[#DFC378]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
