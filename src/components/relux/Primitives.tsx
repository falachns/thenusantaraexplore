"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { LUXURY_EASE } from "@/components/motion/LuxuryMotion";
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
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function ReluxField({
  id,
  label,
  required,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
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
      {children}
      {hint && !error && <p className="text-xs text-[#9AB3AC]">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
          {error}
        </p>
      )}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

interface ReluxSelectProps {
  id: string;
  name: string;
  value: string;
  placeholder: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

/**
 * Custom accessible 0px luxury dropdown replacing native browser select controls.
 */
export function ReluxSelect({
  id,
  name,
  value,
  placeholder,
  options,
  onChange,
}: ReluxSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  };

  const handleButtonKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(options.length - 1);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Enter" && open && activeIndex >= 0) {
      e.preventDefault();
      onChange(options[activeIndex].value);
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-listbox`}
        onClick={handleToggle}
        onKeyDown={handleButtonKeyDown}
        className={cn(
          reluxInputClasses,
          "flex items-center justify-between gap-3 text-left cursor-pointer",
          !selectedOption && "text-[#8CA8A0]"
        )}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[#C5A24E] transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-listbox`}
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: LUXURY_EASE }}
            className="absolute left-0 right-0 top-full z-40 mt-1 max-h-60 overflow-y-auto rounded-none border border-[#C5A24E]/55 bg-[#051814] py-1 shadow-[0_14px_36px_rgba(5,24,20,0.75)]"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === activeIndex;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex min-h-10 cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-sm transition-colors duration-150",
                    isSelected
                      ? "bg-[#103B32] font-medium text-[#DFC378]"
                      : isHighlighted
                        ? "bg-[#092620] text-[#F0F0EF]"
                        : "text-[#D7E2DE]"
                  )}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <Check className="size-3.5 shrink-0 text-[#DFC378]" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export const reluxInputClasses =
  "w-full min-h-11 rounded-none border border-[#C5A24E]/35 bg-[#092620]/85 px-3.5 py-2.5 text-sm text-[#F0F0EF] placeholder:text-[#8CA8A0] transition-colors duration-150 focus-visible:border-[#C5A24E] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C5A24E] aria-[invalid=true]:border-[#F87171]";
