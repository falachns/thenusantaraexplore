import type { Metadata } from "next";
import Link from "next/link";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

export const metadata: Metadata = {
  title: "Terms & Voyage Guidelines",
  description:
    "Inquiry process, reservation terms, and onboard voyage guidelines for PT Kereta Api Indonesia's The Nusantara Explorer luxury tourist train.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#F0F0EF] text-[#103B32]">
      <KawungEdgeBand edge="top" density="dense" height={52} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-medium uppercase tracking-widest text-[#445E58] hover:text-[#103B32]"
        >
          ← Back to The Nusantara Explorer
        </Link>

        <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-normal text-[#103B32] sm:text-5xl">
          Terms &amp; Voyage Guidelines
        </h1>
        <p className="mt-2 text-xs uppercase tracking-widest text-[#9C7D34]">
          PT Kereta Api Indonesia (Persero) · Phase 1 Guidelines
        </p>
        <DoubleGoldDivider tone="green" className="my-6 max-w-xs" />

        <div className="space-y-6 text-sm leading-relaxed text-[#445E58] sm:text-base">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              1. Inquiry-First Reservations
            </h2>
            <p className="mt-2">
              Submitting an inquiry on this website registers your interest and
              travel preferences with the Nusantara Explorer Business team. It
              does not constitute a confirmed ticket or financial charge.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              2. Specifications &amp; Schedules
            </h2>
            <p className="mt-2">
              Route stopovers, departure timings, and detailed cabin dimensions
              marked [TBC] are confirmed per open-trip release or private
              charter agreement prior to payment.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              3. Onboard Conduct
            </h2>
            <p className="mt-2">
              Guests are invited to preserve the calm, smoke-free atmosphere of
              all sleeper cabins, dining carriages, and The Lounge throughout the
              journey.
            </p>
          </section>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
