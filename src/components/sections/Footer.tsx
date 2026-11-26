import React from "react";
import Link from "next/link";
import { KawungEdgeBand } from "@/components/brand/KawungPattern";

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
 * Clean Footer:
 * - Real PT KAI Corporate Headquarters + Customer Service 121 / cs@kai.id (Checklist #19)
 * - Dedicated /privacy-policy and /terms routes (Checklist #15, #16)
 * - LV-style left-to-right smooth underline hover on all menu links
 * - Key Visual bottom Kawung edge band
 */
export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-[#C5A24E]/30 bg-[#051814] text-[#D7E2DE]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-12 lg:gap-12">
          {/* Brand & Real Contact Column */}
          <div className="sm:col-span-12 lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/brand/kai-logo-white.png"
                alt="PT Kereta Api Indonesia"
                width={64}
                height={28}
                className="h-7 w-auto object-contain"
              />
              <span aria-hidden="true" className="h-6 w-px bg-[#C5A24E]/45" />
              <img
                src="/brand/wordmark-gold.png"
                alt="The Nusantara Explorer"
                width={260}
                height={20}
                className="h-4 w-auto object-contain"
              />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9AB3AC]">
              Quiet luxury rooted in Nusantara heritage.{" "}
              <span className="italic text-[#C7D4cf]">
                PT Kereta Api Indonesia’s flagship VVIP tourist train across Java.
              </span>
            </p>

            <address className="mt-6 space-y-1.5 text-xs not-italic text-[#9AB3AC]">
              <p className="font-medium text-[#D7E2DE]">
                PT Kereta Api Indonesia (Persero)
              </p>
              <p>Jl. Perintis Kemerdekaan No. 1, Bandung 40117, Indonesia</p>
              <p>
                <span className="text-[#C5A24E]">Contact Center:</span> 121 ·{" "}
                <FooterUnderlineLink href="mailto:cs@kai.id">
                  cs@kai.id
                </FooterUnderlineLink>
              </p>
              <p>
                <span className="text-[#C5A24E]">NusEx Sales Desk:</span>{" "}
                [Dedicated PIC &amp; WhatsApp TBD]
              </p>
            </address>
          </div>

          {/* Navigation Column 1: Explore */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <FooterUnderlineLink href="#about">Our Story</FooterUnderlineLink>
              </li>
              <li>
                <FooterUnderlineLink href="#journey">
                  Journey &amp; Routes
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

          {/* Navigation Column 2: Voyage Info */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
              Voyage Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <FooterUnderlineLink href="#experience">
                  On-Board Experience
                </FooterUnderlineLink>
              </li>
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
            </ul>
          </div>

          {/* Navigation Column 3: Legal & Official */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <FooterUnderlineLink href="/privacy-policy" nextLink>
                  Privacy Policy
                </FooterUnderlineLink>
              </li>
              <li>
                <FooterUnderlineLink href="/terms" nextLink>
                  Terms &amp; Guidelines
                </FooterUnderlineLink>
              </li>
              <li>
                <FooterUnderlineLink href="https://www.kai.id" external>
                  KAI Official Portal
                </FooterUnderlineLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C5A24E]/20 pt-8 text-xs text-[#9AB3AC] sm:flex-row sm:items-center">
          <p>
            © 2026 PT Kereta Api Indonesia (Persero) · The Nusantara Explorer
          </p>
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

      <KawungEdgeBand edge="bottom" density="dense" height={58} />
    </footer>
  );
}
