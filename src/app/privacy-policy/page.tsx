import type { Metadata } from "next";
import Link from "next/link";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PT Kereta Api Indonesia (Persero) collects, processes, and protects travel inquiry data for The Nusantara Explorer under Indonesia UU PDP No. 27/2022.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs uppercase tracking-widest text-[#9C7D34]">
          Indonesia Personal Data Protection (UU No. 27/2022) · Draft Notice [TBC]
        </p>
        <DoubleGoldDivider tone="green" className="my-6 max-w-xs" />

        <div className="space-y-6 text-sm leading-relaxed text-[#445E58] sm:text-base">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a travel inquiry for The Nusantara Explorer, we
              collect your name, email address, phone or WhatsApp number,
              origin city, preferred travel dates, passenger count, cabin tier
              interest, and optional accessibility or dietary notes.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              2. Purpose of Processing
            </h2>
            <p className="mt-2">
              Your details are used solely by PT Kereta Api Indonesia (Persero)
              and the dedicated Nusantara Explorer Business team to prepare
              tailored itinerary availability, issue quotations, and coordinate
              concierge follow-up.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[#103B32]">
              3. Data Retention &amp; Rights
            </h2>
            <p className="mt-2">
              We retain inquiry records only as long as required for voyage
              coordination and regulatory compliance under Indonesia Law No. 27
              of 2022. You may request access, correction, or deletion of your
              personal data at any time through our customer care desk at{" "}
              <a
                href="mailto:cs@kai.id"
                className="font-medium text-[#103B32] underline underline-offset-2"
              >
                cs@kai.id
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
