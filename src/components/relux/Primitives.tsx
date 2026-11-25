import React from "react";
import { cn } from "@/lib/utils";

/*
 * RelUX-aligned UI Primitives adapted for The Nusantara Explorer Brand Preset.
 * Maintains RelUX focus ring, label, and error conventions while expressing
 * Hijau Kawung (#103B32), Emas Prada (#C5A24E), and Kertas (#F0F0EF).
 */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "outline-gold" | "green" | "outline-green";
  size?: "sm" | "md" | "lg";
}

export function ReluxButton({
  className,
  variant = "gold",
  size = "md",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-colors duration-200 cursor-pointer touch-manipulation rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A24E] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    gold: "bg-[#C5A24E] text-[#051814] hover:bg-[#DFC378] active:bg-[#a88739]",
    "outline-gold":
      "border border-[#C5A24E]/70 bg-transparent text-[#F0F0EF] hover:border-[#C5A24E] hover:bg-[#C5A24E]/15",
    green: "bg-[#103B32] text-[#F0F0EF] hover:bg-[#092620] active:bg-[#051814]",
    "outline-green":
      "border border-[#103B32]/40 bg-transparent text-[#103B32] hover:border-[#103B32] hover:bg-[#103B32]/8",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "min-h-10 px-4 py-2 text-xs uppercase tracking-widest",
    md: "min-h-11 px-6 py-2.5 text-sm",
    lg: "min-h-12 px-7 py-3 text-sm",
  };

  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ReluxBadge({
  className,
  tone = "gold",
  children,
}: {
  className?: string;
  tone?: "gold" | "green" | "tbc";
  children: React.ReactNode;
}) {
  const tones = {
    gold: "border-[#C5A24E]/45 bg-[#C5A24E]/12 text-[#DFC378]",
    green: "border-[#103B32]/25 bg-[#103B32]/8 text-[#103B32]",
    tbc: "border-[#C5A24E]/40 bg-[#092620]/70 text-[#DFC378]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-none border px-3 py-1 text-[11px] font-medium uppercase tracking-wider",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function ReluxField({
  id,
  label,
  required,
  optional,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-medium uppercase tracking-wider text-[#F0F0EF]"
        >
          {label}
          {required && (
            <span className="ml-1 text-[#DFC378]" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optional && (
          <span className="text-[11px] italic text-[#9AB3AC]">Optional</span>
        )}
        {required && !optional && (
          <span className="text-[11px] text-[#DFC378]">Required</span>
        )}
      </div>
      {children}
      {hint && !error && (
        <p className="text-xs text-[#9AB3AC]">{hint}</p>
      )}
      {error && (
        <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
          {error}
        </p>
      )}
    </div>
  );
}

export const reluxInputClasses =
  "w-full min-h-11 rounded-none border border-[#C5A24E]/35 bg-[#092620]/85 px-3.5 py-2.5 text-sm text-[#F0F0EF] placeholder:text-[#8CA8A0] transition-colors duration-150 focus-visible:border-[#C5A24E] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C5A24E] aria-[invalid=true]:border-[#F87171]";
