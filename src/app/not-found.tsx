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
          src="/brand/kai-logo-white.png"
          alt="KAI"
          width={64}
          height={28}
          className="mb-6 h-6 w-auto object-contain"
        />
        <img
          src="/brand/wordmark-gold.png"
          alt="The Nusantara Explorer"
          width={320}
          height={24}
          className="mb-8 h-4 w-auto object-contain sm:h-5"
        />

        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#C5A24E]">
          Error 404
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-normal text-[#F0F0EF] sm:text-5xl">
          This Carriage Is Not on the Track
        </h1>
        <DoubleGoldDivider className="my-6 w-full max-w-xs" />
        <p className="text-sm leading-relaxed text-[#D7E2DE] sm:text-base">
          The page you requested has moved or does not exist. Return to our main
          station to explore our cabins and corridors.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#C5A24E] px-6 py-2.5 text-sm font-semibold text-[#051814] transition-colors duration-150 hover:bg-[#DFC378]"
          >
            Return Home
          </Link>
          <Link
            href="/#inquiry"
            className="inline-flex min-h-11 items-center justify-center rounded-none border border-[#C5A24E]/60 px-6 py-2.5 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#092620]"
          >
            Plan Your Journey
          </Link>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
