"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { DoubleGoldDivider, KawungEdgeBand } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function FooterUnderlineLink({
  href,
  children,
  external,
  nextLink,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  nextLink?: boolean;
}) {
  const inner = (
    <span className="relative inline-block py-0.5">
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#DFC378] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    </span>
  );

  const classes =
    "group inline-flex items-center transition-colors duration-200 hover:text-[#DFC378] focus-visible:text-[#DFC378]";

  if (nextLink) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
      className={classes}
    >
      {inner}
    </a>
  );
}

const WHATSAPP_URL =
  "https://wa.me/628123456789?text=Hello%20NusEx%20Team%2C%20I%20would%20like%20to%20enquire%20about%20The%20Nusantara%20Explorer.";

/**
 * Centered Unmask-Scroll Architectural Footer:
 * - Unmask Curtain Reveal on tablet/desktop (`md:sticky md:bottom-0 md:z-0`) beneath `<main className="relative z-10">`
 * - Visible Cabins-style coachwork backdrop with subtle darker emerald scrim
 * - Centered vertical stack: White KAI + Danantara logos -> Gold Wordmark -> Batik Accent Divider (`DoubleGoldDivider`) -> Centered 3 columns (Contacts, Explore, Voyage Info)
 * - Clean borderless Floating "Contact Team" WhatsApp button + footer-only borderless Back-to-Top
 */
export function Footer() {
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const el = bottomSentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(entry.isIntersecting),
      { rootMargin: "320px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ensureFooterVisibleOnFocus = () => {
    if (
      window.innerWidth >= 1024 &&
      window.scrollY + window.innerHeight <
        document.documentElement.scrollHeight - 24
    ) {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <footer
        onFocus={ensureFooterVisibleOnFocus}
        className="relative z-0 overflow-hidden border-t border-[#C5A24E]/30 bg-[#051814] text-[#D7E2DE] lg:sticky lg:bottom-0"
      >
        {/* Cabins-Style Visible Photography Backdrop with Darker Emerald Scrim */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/images/train-exterior-kawung.webp"
            alt=""
            width={1024}
            height={576}
            loading="lazy"
            className="h-full w-full transform-gpu object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051814]/82 via-[#051814]/65 to-[#051814]/92" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-20 sm:px-6 sm:pt-24 sm:pb-[88px] lg:px-8 lg:pt-24 lg:pb-[88px]">
          {/* Centered Top Brand Stack */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-4">
                <img
                  src="/brand/kai-logo-white.png"
                  alt="KAI"
                  width={372}
                  height={164}
                  className="h-7 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-6 w-px bg-[#C5A24E]/45" />
                <img
                  src="/brand/danantara-logo-white.png"
                  alt="Danantara Indonesia"
                  width={385}
                  height={96}
                  className="h-7 w-auto object-contain"
                />
              </div>

            <div className="mt-5 flex justify-center">
              <img
                src="/brand/wordmark-gold.png"
                alt="The Nusantara Explorer"
                width={320}
                height={24}
                className="h-5 w-auto object-contain sm:h-6"
              />
            </div>

            <DoubleGoldDivider className="mx-auto my-8 w-full max-w-xs" />
          </div>

          {/* Left-Aligned 3 Columns with Identical Equal Horizontal Gaps on Desktop (Contacts · Explore · Voyage Info) */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 text-left sm:grid-cols-2 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-8">
            {/* Column 1: Contacts (full row on sm/md tablet to avoid line break; single-line natural width on lg+) */}
            <div className="sm:col-span-2 lg:w-auto lg:shrink-0">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                Contacts
              </h3>
              <address className="mt-4 flex flex-col items-start space-y-2.5 text-sm not-italic text-[#D7E2DE]">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1.5 size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <span className="py-0.5 lg:whitespace-nowrap">
                    Jl. Perintis Kemerdekaan No. 1, Bandung 40117
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <span className="py-0.5">Contact Center 121</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail
                    className="size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <FooterUnderlineLink href="mailto:cs@kai.id">
                    cs@kai.id
                  </FooterUnderlineLink>
                </p>
                <p className="flex items-center gap-2.5">
                  <WhatsAppIcon className="size-3.5 shrink-0 text-[#C5A24E]" />
                  <FooterUnderlineLink href={WHATSAPP_URL} external>
                    NusEx Team · +62 8123456789
                  </FooterUnderlineLink>
                </p>
              </address>
            </div>

            {/* Column 2: Explore (centered smoothly between Contacts and Voyage Info via justify-between) */}
            <div className="lg:w-auto lg:shrink-0">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                Explore
              </h3>
              <ul className="mt-4 flex flex-col items-start space-y-2.5 text-sm lg:whitespace-nowrap">
                <li>
                  <FooterUnderlineLink href="#about">Our Story</FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#journey">
                    Curated Cultural Experience
                  </FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#cabins">
                    Classes &amp; Cabins
                  </FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#facilities">
                    Facilities
                  </FooterUnderlineLink>
                </li>
              </ul>
            </div>

            {/* Column 3: Voyage Info */}
            <div className="lg:w-auto lg:shrink-0">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                Voyage Info
              </h3>
              <ul className="mt-4 flex flex-col items-start space-y-2.5 text-sm lg:whitespace-nowrap">
                <li>
                  <FooterUnderlineLink href="#gallery">
                    Photo Gallery
                  </FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#faq">
                    Frequently Asked Questions
                  </FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#inquiry">
                    Plan Your Journey
                  </FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="https://www.kai.id" external>
                    KAI Official Website
                  </FooterUnderlineLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-24 flex flex-col items-center justify-center gap-3 border-t border-[#C5A24E]/25 pt-8 text-center text-xs text-[#D7E2DE]">
            <p>© 2026 The Nusantara Explorer</p>
            <div className="flex flex-wrap justify-center gap-6">
              <FooterUnderlineLink href="/privacy-policy" nextLink>
                Privacy Policy
              </FooterUnderlineLink>
              <FooterUnderlineLink href="/terms" nextLink>
                Terms &amp; Guidelines
              </FooterUnderlineLink>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <KawungEdgeBand edge="bottom" density="dense" height={58} />
        </div>
      </footer>

      {/* Non-sticky bottom sentinel: anchors #footer links & detects true bottom unmask zone */}
      <div
        ref={bottomSentinelRef}
        id="footer"
        aria-hidden="true"
        className="pointer-events-none h-px w-full"
      />

      {/* Unified Floating Control Dock (12px gap per @better-layout, Safe Area aware, Borderless) */}
      <div
        style={{
          bottom: "max(1.25rem, env(safe-area-inset-bottom))",
          right: "max(1.25rem, env(safe-area-inset-right))",
        }}
        className="fixed z-30 flex flex-col items-end gap-3"
      >
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              key="back-to-top"
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="inline-flex size-11 items-center justify-center rounded-none bg-[#103B32] text-[#DFC378] shadow-lg backdrop-blur-md transition-[background-color,color] duration-200 hover:bg-[#C5A24E] hover:text-[#051814] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E] cursor-pointer"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Team via WhatsApp (+62 8123456789)"
          className="inline-flex h-11 items-center gap-2.5 rounded-none bg-[#092620]/95 px-4 text-[#DFC378] shadow-[0_8px_28px_rgba(5,24,20,0.55)] backdrop-blur-md transition-[background-color,color] duration-200 hover:bg-[#C5A24E] hover:text-[#051814] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E]"
        >
          <WhatsAppIcon className="size-4 shrink-0" />
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
            Contact Team
          </span>
        </a>
      </div>
    </>
  );
}
