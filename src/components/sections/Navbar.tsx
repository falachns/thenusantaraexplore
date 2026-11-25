"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/nusantara";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { cn } from "@/lib/utils";

/**
 * Architectural 3-zone luxury header:
 * - Transparent at top over the hero, smooth transition to emerald surface on scroll
 * - Left: Burger Menu trigger (opens full-height navigation drawer)
 * - Center: THE NUSANTARA EXPLORER official wordmark (KAI logo omitted for minimal purity)
 * - Right: Secondary gold "Plan Your Journey" CTA button
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setTimeout(() => toggleBtnRef.current?.focus(), 0);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled || menuOpen
            ? "border-b border-[#C5A24E]/25 bg-[#092620]/96 backdrop-blur-md shadow-[0_8px_30px_rgba(5,24,20,0.35)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto grid h-[74px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Burger Menu Icon */}
          <div className="flex items-center justify-start">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="luxury-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-none px-1.5 text-[#F0F0EF] transition-colors duration-200 hover:text-[#DFC378] focus-visible:outline-2 focus-visible:outline-[#C5A24E] cursor-pointer"
            >
              {menuOpen ? (
                <X className="size-5 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="size-5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] md:inline">
                Menu
              </span>
            </button>
          </div>

          {/* Center: Centered Official Wordmark */}
          <a
            href="#top"
            aria-label="The Nusantara Explorer: Back to top"
            className="flex justify-center justify-self-center rounded-none py-1 focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
          >
            <img
              src="/brand/wordmark-gold.png"
              alt="The Nusantara Explorer"
              width={260}
              height={20}
              className="h-3 w-auto max-w-[155px] object-contain sm:h-4 sm:max-w-none"
            />
          </a>

          {/* Right: Secondary Gold Button "Plan Your Journey" */}
          <div className="flex items-center justify-end">
            <a
              href="#inquiry"
              className={cn(
                "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-none border border-[#C5A24E] px-2.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#DFC378] transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814] sm:px-5 sm:text-[11px] sm:tracking-[0.18em]",
                scrolled
                  ? "bg-transparent"
                  : "bg-[#051814]/30 backdrop-blur-xs"
              )}
            >
              Plan Your Journey
            </a>
          </div>
        </div>
      </motion.header>

      {/* Architectural Left-Slide Luxury Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            onClick={closeMenu}
            className="fixed inset-0 z-50 bg-[#051814]/75 backdrop-blur-xs"
          >
            <motion.aside
              id="luxury-nav-drawer"
              aria-label="Site navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-dvh w-full max-w-sm flex-col justify-between rounded-none border-r border-[#C5A24E]/30 bg-[#092620] px-6 py-6 text-[#F0F0EF] sm:px-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#C5A24E]/20 pb-5">
                  <img
                    src="/brand/wordmark-gold.png"
                    alt="The Nusantara Explorer"
                    width={220}
                    height={17}
                    className="h-3.5 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="inline-flex size-10 items-center justify-center rounded-none border border-[#C5A24E]/35 text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:text-[#DFC378] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-7">
                  <ul className="divide-y divide-[#C5A24E]/12">
                    {NAV_ITEMS.map((item, idx) => (
                      <li key={item.href}>
                        <a
                          ref={idx === 0 ? firstLinkRef : undefined}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex min-h-12 items-center justify-between py-2 text-sm uppercase tracking-[0.2em] text-[#F0F0EF] transition-colors duration-150 hover:text-[#DFC378]"
                        >
                          <span>{item.label}</span>
                          <span className="text-[11px] tabular-nums text-[#C5A24E]/65 transition-transform duration-200 group-hover:translate-x-1">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="pt-6">
                <DoubleGoldDivider className="mb-5" />
                <a
                  href="#inquiry"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-none border border-[#C5A24E] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#DFC378] transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814]"
                >
                  Plan Your Journey
                </a>
                <p className="mt-4 text-[11px] leading-relaxed text-[#9AB3AC]">
                  Private rail sanctuary by PT Kereta Api Indonesia. Inquiries curated via bespoke concierge consultation.
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
