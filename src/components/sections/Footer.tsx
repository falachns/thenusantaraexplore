"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Compass, Mail, MapPin, Phone } from "lucide-react";
import { KawungEdgeBand } from "@/components/brand/KawungPattern";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";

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

/**
 * Architectural Footer:
 * - Row 1: KAI White + Danantara White logos; Row 2: The Nusantara Explorer gold wordmark below
 * - Icon-annotated Contact details (no duplicate corporate line or removed intro copy)
 * - Balanced 2 link columns (Explore + Voyage Info incl. KAI Official Website); Legal kept clean in bottom bar
 * - Smooth Back-to-Top arrow icon button fixed at bottom-right
 */
export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        ref={footerRef}
        id="footer"
        className="relative overflow-hidden border-t border-[#C5A24E]/30 bg-[#051814] text-[#D7E2DE]"
      >
        {/* Atmospheric Photography Background + Dark Luxury Overlay Layer */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/images/train-exterior-kawung.webp"
            alt=""
            width={1024}
            height={576}
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051814]/92 via-[#051814]/82 to-[#051814]/96" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid gap-10 sm:grid-cols-12 lg:gap-12">
            {/* Brand & Icon-Annotated Contact Column */}
            <div className="sm:col-span-12 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src="/brand/kai-logo-white.png"
                  alt="KAI"
                  width={64}
                  height={28}
                  className="h-7 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-6 w-px bg-[#C5A24E]/45" />
                <img
                  src="/brand/danantara-logo-white.webp"
                  alt="Danantara Indonesia"
                  width={222}
                  height={72}
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="mt-5">
                <img
                  src="/brand/wordmark-gold.png"
                  alt="The Nusantara Explorer"
                  width={280}
                  height={21}
                  className="h-4 w-auto object-contain sm:h-5"
                />
              </div>

              <address className="mt-6 space-y-2.5 text-xs not-italic text-[#9AB3AC]">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <span>Jl. Perintis Kemerdekaan No. 1, Bandung 40117, Indonesia</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <span>Contact Center 121</span>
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
                  <Compass
                    className="size-3.5 shrink-0 text-[#C5A24E]"
                    aria-hidden="true"
                  />
                  <span>NusEx Sales Desk · [Dedicated PIC &amp; WhatsApp TBD]</span>
                </p>
              </address>
            </div>

            {/* Navigation Column 1: Explore */}
            <div className="sm:col-span-6 lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <FooterUnderlineLink href="#about">Our Story</FooterUnderlineLink>
                </li>
                <li>
                  <FooterUnderlineLink href="#journey">
                    Curated Experience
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

            {/* Navigation Column 2: Voyage Info (includes KAI Official Website) */}
            <div className="sm:col-span-6 lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                Voyage Info
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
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

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C5A24E]/20 pt-8 text-xs text-[#9AB3AC] sm:flex-row sm:items-center">
            <p>© 2026 The Nusantara Explorer</p>
            <div className="flex flex-wrap gap-6">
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

      {/* Floating Bottom-Right Back-to-Top Arrow Icon Button */}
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
            style={{
              bottom: "max(1.25rem, env(safe-area-inset-bottom))",
              right: "max(1.25rem, env(safe-area-inset-right))",
            }}
            className="fixed z-30 inline-flex size-11 items-center justify-center rounded-none bg-[#103B32] text-[#DFC378] shadow-lg backdrop-blur-md transition-[background-color,color] duration-200 hover:bg-[#C5A24E] hover:text-[#051814] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E] cursor-pointer"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
