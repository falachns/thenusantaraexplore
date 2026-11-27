"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/nusantara";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import { cn } from "@/lib/utils";

const drawerListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.14,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.025,
      staggerDirection: -1,
    },
  },
};

const drawerItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.22, ease: LUXURY_EASE },
  },
};

/**
 * Architectural 3-zone luxury header:
 * - Transparent at top over the hero, smooth transition to emerald surface on scroll
 * - Left: Burger Menu trigger (Louis Vuitton cascading drawer)
 * - Center: Enlarged THE NUSANTARA EXPLORER official wordmark
 * - Right: Secondary gold "Plan Your Journey" CTA button
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldRestoreFocusRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        shouldRestoreFocusRef.current = true;
        setMenuOpen(false);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleRequestClose = (restoreFocus = false) => {
    shouldRestoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled || menuOpen
            ? "border-b border-[#C5A24E]/25 bg-[#092620]/96 backdrop-blur-md shadow-[0_8px_30px_rgba(5,24,20,0.35)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto grid h-[78px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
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

          {/* Center: Enlarged Centered Official Wordmark */}
          <a
            href="#top"
            aria-label="The Nusantara Explorer: Back to top"
            className="flex justify-center justify-self-center rounded-none py-1 focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
          >
            <img
              src="/brand/wordmark-gold.png"
              alt="The Nusantara Explorer"
              width={320}
              height={24}
              className="h-3.5 w-auto max-w-[185px] object-contain sm:h-[20px] sm:max-w-none md:h-6"
            />
          </a>

          {/* Right: Secondary Gold Button "Plan Your Journey" (hidden on mobile < sm) */}
          <div className="flex items-center justify-end">
            <a
              href="#inquiry"
              className={cn(
                "hidden min-h-10 items-center justify-center whitespace-nowrap rounded-none border border-[#C5A24E] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#DFC378] transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814] sm:inline-flex md:px-5 md:tracking-[0.18em]",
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
      <AnimatePresence
        onExitComplete={() => {
          if (shouldRestoreFocusRef.current) {
            shouldRestoreFocusRef.current = false;
            toggleBtnRef.current?.focus();
          }
        }}
      >
        {menuOpen && (
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.36, ease: LUXURY_EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.42, ease: LUXURY_EASE } }}
            onClick={() => handleRequestClose(true)}
            className="fixed inset-0 z-50 touch-none overscroll-none bg-[#051814]/75 backdrop-blur-xs"
          >
            <motion.aside
              ref={drawerRef}
              id="luxury-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0, transition: { duration: 0.48, ease: LUXURY_EASE } }}
              exit={{ x: "-100%", transition: { duration: 0.45, ease: LUXURY_EASE } }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-dvh w-full max-w-sm touch-pan-y flex-col justify-between overflow-y-auto overscroll-contain rounded-none border-r border-[#C5A24E]/30 bg-[#092620] px-6 py-6 text-[#F0F0EF] sm:px-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#C5A24E]/20 pb-5">
                  <img
                    src="/brand/wordmark-gold.png"
                    alt="The Nusantara Explorer"
                    width={240}
                    height={18}
                    className="h-4 w-auto object-contain"
                  />
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => handleRequestClose(true)}
                    aria-label="Close navigation menu"
                    className="inline-flex size-10 items-center justify-center rounded-none border border-[#C5A24E]/35 text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:text-[#DFC378] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-8">
                  <motion.ul
                    variants={drawerListVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="divide-y divide-[#C5A24E]/12"
                  >
                    {NAV_ITEMS.map((item) => (
                      <motion.li key={item.href} variants={drawerItemVariants}>
                        <a
                          href={item.href}
                          onClick={() => handleRequestClose(false)}
                          className="group flex min-h-12 items-center py-2.5 text-sm uppercase tracking-[0.22em] text-[#F0F0EF] transition-colors duration-200 hover:text-[#DFC378]"
                        >
                          <span className="relative py-1">
                            {item.label}
                            <span
                              aria-hidden="true"
                              className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#DFC378] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                            />
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </motion.ul>
                </nav>
              </div>

              <div className="pt-6">
                <DoubleGoldDivider className="mb-5" />
                <a
                  href="#inquiry"
                  onClick={() => handleRequestClose(false)}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-none border border-[#C5A24E] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#DFC378] transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814]"
                >
                  Plan Your Journey
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
