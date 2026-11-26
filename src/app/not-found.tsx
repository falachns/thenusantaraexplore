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
          This Carriage Is Not on the Track
        </h1>
        <DoubleGoldDivider className="my-6 w-full max-w-xs" />
        <p className="max-w-md text-sm leading-relaxed text-[#D7E2DE] sm:max-w-lg sm:text-base">
          You have wandered beyond our scheduled passage. Return to our main
          concourse to explore our suites and curated corridors.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-none bg-[#C5A24E] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#051814] transition-colors duration-200 hover:bg-[#DFC378]"
          >
            Return Home
          </Link>
          <Link
            href="/#inquiry"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-none border border-[#C5A24E] bg-[#051814]/30 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFC378] backdrop-blur-xs transition-colors duration-200 hover:bg-[#C5A24E] hover:text-[#051814]"
          >
            Plan Your Journey
          </Link>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
