import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { KawungEdgeBand, DoubleGoldDivider } from "@/components/brand/KawungPattern";

export const metadata: Metadata = {
  title: "Thank You for Your Inquiry",
  description:
    "Your travel plan for The Nusantara Explorer has been received. Our Business concierge team will follow up personally.",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; name?: string; cabin?: string; via?: string }>;
}) {
  const params = await searchParams;
  const refCode = params.ref || "NUSEX-2026";
  const guestName = params.name || "Valued Guest";
  const cabin = params.cabin;
  const via = params.via || "WhatsApp";

  return (
    <div className="flex min-h-dvh flex-col justify-between bg-[#103B32] text-[#F0F0EF]">
      <KawungEdgeBand edge="top" density="dense" height={52} />

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-none border border-[#C5A24E] bg-[#092620] text-[#C5A24E]">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </div>

        <p className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-[#C5A24E]">
          Inquiry Recorded · Reference {refCode}
        </p>

        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-normal text-[#F0F0EF] sm:text-5xl">
          Thank You, {guestName}
        </h1>

        <DoubleGoldDivider className="my-6 w-full max-w-xs" />

        <p className="text-base leading-relaxed text-[#D7E2DE]">
          We have recorded your travel plan
          {cabin ? ` for ${cabin}` : ""}. Our Business concierge will review
          your preferred dates and reach out via{" "}
          <span className="font-medium text-[#DFC378]">{via}</span>.
        </p>

        <ol className="mt-8 w-full max-w-md space-y-2 border-y border-[#C5A24E]/25 py-5 text-left text-xs text-[#C7D4cf]">
          <li>1. Business team reviews corridor &amp; cabin availability.</li>
          <li>2. Personal quotation sent via {via} and email.</li>
          <li>3. Reservation confirmed directly with our concierge.</li>
        </ol>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-none bg-[#C5A24E] px-6 py-2.5 text-sm font-semibold text-[#051814] transition-colors duration-150 hover:bg-[#DFC378]"
          >
            Back to Homepage
          </Link>
        </div>
      </main>

      <KawungEdgeBand edge="bottom" density="dense" height={52} />
    </div>
  );
}
