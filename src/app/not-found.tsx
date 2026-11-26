import type { Metadata } from "next";
import Link from "next/link";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found. Return to The Nusantara Explorer homepage or plan your luxury rail journey.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#103B32] text-[#F0F0EF]">
      <KawungEdgeBand edge="top" density="dense" height={52} />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <img
          src="/brand/wordmark-gold.png"
          alt="The Nusantara Explorer"
          width={340}
          height={26}
          className="mb-8 h-5 w-auto object-contain sm:h-6"
        />

        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl md:text-5xl">
          An Uncharted Passage
        </h1>
        <DoubleGoldDivider className="my-6 w-full max-w-xs" />
        <p className="max-w-xl text-sm leading-relaxed text-[#D7E2DE] sm:text-base">
          You have wandered beyond our scheduled passage. Allow our concierge to
          guide you back to the sanctuary of our main concourse to explore our
          private suites, dining carriages, and curated corridors across Indonesia.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#C5A24E] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#051814] transition-all duration-300 hover:bg-[#DFC378] hover:shadow-[0_0_24px_rgba(197,162,78,0.3)] active:bg-[#B3903C]"
          >
            Return to Sanctuary
          </Link>
          <Link
            href="/#plan-journey"
            className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#C5A24E]/60 px-7 py-3 text-xs font-medium uppercase tracking-wider text-[#F0F0EF] transition-all duration-300 hover:border-[#C5A24E] hover:bg-[#C5A24E]/10 hover:text-white"
          >
            Plan Your Journey
          </Link>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
