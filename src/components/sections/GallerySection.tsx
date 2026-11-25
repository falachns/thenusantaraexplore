"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/nusantara";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Cabins",
  "Dining",
  "Lounge",
  "Interior",
  "Nusantara",
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = () => {
    setLightboxItem(null);
    setTimeout(() => lastTriggerRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight" && filtered.length > 1) {
        const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(filtered[(idx + 1) % filtered.length]);
      } else if (e.key === "ArrowLeft" && filtered.length > 1) {
        const idx = filtered.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(
          filtered[(idx - 1 + filtered.length) % filtered.length]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem, filtered]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#092620] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="gallery-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
            >
              Moments That Make the Journey
            </h2>
            <p className="mt-3 text-base text-[#D7E2DE]">
              A curated visual archive of authentic carriages, Batik Kawung
              details, and Indonesian landscapes, graded in our dark, warm,
              golden aesthetic.
            </p>
          </div>

          <a
            href="#inquiry"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-none border border-[#C5A24E]/60 px-5 py-2 text-sm font-medium text-[#F0F0EF] transition-colors duration-150 hover:border-[#C5A24E] hover:bg-[#C5A24E]/15"
          >
            Plan Your Journey
          </a>
        </LuxuryReveal>

        <div
          role="tablist"
          aria-label="Gallery photo categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "min-h-10 rounded-none px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer",
                  active
                    ? "bg-[#C5A24E] text-[#051814]"
                    : "border border-[#C5A24E]/30 text-[#D7E2DE] hover:border-[#C5A24E] hover:text-[#F0F0EF]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setLightboxItem(item);
              }}
              aria-label={`View larger image: ${item.title}`}
              className="group relative min-w-0 overflow-hidden rounded-none border border-[#C5A24E]/25 bg-[#051814] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A24E]"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={600}
                loading="lazy"
                className="nusex-photo-grade aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#051814]/90 via-transparent to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-[#C5A24E]">
                    {item.category}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F0F0EF]">
                    {item.title}
                  </p>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-none border border-[#C5A24E]/45 bg-[#092620]/80 text-[#DFC378]">
                  <Expand className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#051814]/95 p-4 backdrop-blur-sm overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-none border border-[#C5A24E]/40 bg-[#092620]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#C5A24E]/20 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-[#C5A24E]">
                    {lightboxItem.category}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F0F0EF]">
                    {lightboxItem.title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {filtered.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => {
                          const idx = filtered.findIndex(
                            (i) => i.id === lightboxItem.id
                          );
                          setLightboxItem(
                            filtered[(idx - 1 + filtered.length) % filtered.length]
                          );
                        }}
                        className="inline-flex size-10 items-center justify-center rounded-none border border-[#C5A24E]/35 text-[#F0F0EF] hover:border-[#C5A24E] cursor-pointer"
                      >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => {
                          const idx = filtered.findIndex(
                            (i) => i.id === lightboxItem.id
                          );
                          setLightboxItem(filtered[(idx + 1) % filtered.length]);
                        }}
                        className="inline-flex size-10 items-center justify-center rounded-none border border-[#C5A24E]/35 text-[#F0F0EF] hover:border-[#C5A24E] cursor-pointer"
                      >
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    ref={closeBtnRef}
                    type="button"
                    aria-label="Close gallery preview"
                    onClick={closeLightbox}
                    className="inline-flex size-10 items-center justify-center rounded-none border border-[#C5A24E]/35 text-[#F0F0EF] hover:border-[#C5A24E] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                width={1200}
                height={900}
                className="nusex-photo-grade max-h-[75dvh] w-full bg-[#051814] object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
