"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "nusex_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage failure
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-[4.5rem] left-4 right-4 z-30 mx-auto max-w-xl rounded-none border border-[#C5A24E]/40 bg-[#051814]/95 p-4 text-xs text-[#D7E2DE] shadow-xl backdrop-blur-md sm:bottom-5 sm:left-6 sm:right-auto"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="leading-relaxed">
          We use essential cookies and privacy-safe analytics to improve your
          visit. Read our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#DFC378] underline underline-offset-2 hover:text-[#F0F0EF]"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={() => choose("essential")}
          aria-label="Dismiss cookie notice"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-none text-[#9AB3AC] hover:text-[#F0F0EF] cursor-pointer"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="inline-flex min-h-9 items-center justify-center rounded-none bg-[#C5A24E] px-4 py-1.5 font-semibold text-[#051814] transition-colors duration-150 hover:bg-[#DFC378] cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="inline-flex min-h-9 items-center justify-center rounded-none border border-[#C5A24E]/40 px-4 py-1.5 font-medium text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
