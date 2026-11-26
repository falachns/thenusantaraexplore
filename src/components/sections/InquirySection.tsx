"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, Shield } from "lucide-react";
import { DoubleGoldDivider, KawungSingleUnit } from "@/components/brand/KawungPattern";
import { LuxuryReveal } from "@/components/motion/LuxuryMotion";
import {
  ReluxButton,
  ReluxField,
  ReluxSelect,
  reluxInputClasses,
  type SelectOption,
} from "@/components/relux/Primitives";

interface InquirySectionProps {
  preselectedCabin?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  countryCity: string;
  travelDate: string;
  passengers: string;
  preferredCabin: string;
  journeyType: string;
  estimatedPlan: string;
  preferredContact: string;
  specialRequirements: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  countryCity: "",
  travelDate: "",
  passengers: "",
  preferredCabin: "",
  journeyType: "",
  estimatedPlan: "",
  preferredContact: "WhatsApp",
  specialRequirements: "",
  message: "",
  consent: false,
};

const PASSENGER_OPTIONS: SelectOption[] = [
  { value: "1 Guest", label: "1 Guest" },
  { value: "2 Guests", label: "2 Guests" },
  { value: "3–6 Guests (Small Group)", label: "3–6 Guests (Small Group)" },
  { value: "7–20 Guests (Private Party)", label: "7–20 Guests (Private Party)" },
  {
    value: "21+ Guests (Full / Multi-Coach Charter)",
    label: "21+ Guests (Full / Multi-Coach Charter)",
  },
];

const CABIN_OPTIONS: SelectOption[] = [
  { value: "Compact Class", label: "Compact Class" },
  { value: "Advance Class", label: "Advance Class" },
  { value: "Signature Class", label: "Signature Class" },
  {
    value: "Mixed / Need Recommendation",
    label: "Mixed / Need Recommendation",
  },
];

const JOURNEY_OPTIONS: SelectOption[] = [
  { value: "Curated Open Trip", label: "Curated Open Trip" },
  { value: "Private / Family Charter", label: "Private / Family Charter" },
  {
    value: "Corporate / Diplomatic Charter",
    label: "Corporate / Diplomatic Charter",
  },
];

const CONTACT_OPTIONS: SelectOption[] = [
  { value: "WhatsApp", label: "WhatsApp" },
  { value: "Email", label: "Email" },
  { value: "Phone Call", label: "Phone Call" },
];

/**
 * Contact & Inquiry Form Section:
 * - Clean unified grid without numbered subheadings
 * - Custom ReluxSelect dropdowns (non-native)
 * - Asterisk (*) markers for required fields; no Optional text clutter
 * - Mandatory Indonesia UU PDP No. 27/2022 Privacy Consent
 */
export function InquirySection({ preselectedCabin }: InquirySectionProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [todayIso, setTodayIso] = useState<string>("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTodayIso(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (preselectedCabin) {
      setForm((prev) => ({ ...prev, preferredCabin: preselectedCabin }));
    }
  }, [preselectedCabin]);

  const validateField = (
    key: keyof FormState,
    value: string | boolean
  ): string | undefined => {
    if (key === "name" && !String(value).trim()) {
      return "Please enter your full name.";
    }
    if (key === "email") {
      const email = String(value).trim();
      if (!email) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return "Enter a valid email address (for example, name@domain.com).";
      }
    }
    if (key === "phone") {
      const phone = String(value).trim();
      if (!phone) return "Please enter your WhatsApp or phone number.";
      if (phone.replace(/\D/g, "").length < 8) {
        return "Enter a valid phone or WhatsApp number with country code.";
      }
    }
    if (key === "consent" && value !== true) {
      return "Please agree to the privacy consent before submitting your inquiry.";
    }
    return undefined;
  };

  const handleBlur = (key: keyof FormState) => {
    const err = validateField(key, form[key]);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[key] = err;
      else delete next[key];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors: FormErrors = {};
    (["name", "email", "phone", "consent"] as const).forEach((k) => {
      const err = validateField(k, form[k]);
      if (err) nextErrors[k] = err;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      const el = document.getElementById(`field-${firstField}`);
      el?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      const code = `NUSEX-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      const q = new URLSearchParams({
        ref: code,
        name: form.name.trim(),
        via: form.preferredContact || "WhatsApp",
      });
      if (form.preferredCabin) q.set("cabin", form.preferredCabin);
      router.push(`/thank-you?${q.toString()}`);
    }, 1800);
  };

  const errorEntries = Object.entries(errors) as Array<[keyof FormState, string]>;

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="border-t border-[#C5A24E]/30 bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal className="mx-auto max-w-2xl text-center">
          <img
            src="/brand/wordmark-gold.png"
            alt="The Nusantara Explorer"
            width={340}
            height={26}
            className="mx-auto mb-5 h-5 w-auto object-contain"
          />
          <h2
            id="inquiry-heading"
            className="text-3xl font-light leading-[1.12] tracking-tight text-[#F0F0EF] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15]"
          >
            <span className="font-[family-name:var(--font-sans)] font-light">
              Plan Your{" "}
            </span>
            <span className="font-[family-name:var(--font-display)] font-normal text-[#DFC378]">
              Journey
            </span>
          </h2>
          <DoubleGoldDivider className="mx-auto my-6 max-w-xs" />
          <p className="text-base text-[#D7E2DE]">
            Share your travel plan below. Our Business concierge will follow up
            with tailored availability and quotation.
          </p>
        </LuxuryReveal>

        <LuxuryReveal
          delay={0.1}
          className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-none border border-[#C5A24E]/35 bg-[#092620]/90 p-6 sm:p-10"
        >
          {/* Smooth Submission Overlay Animation */}
          <AnimatePresence>
            {submitting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#092620]/98 p-6 text-center backdrop-blur-sm"
              >
                <div className="relative mb-5">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    className="size-16 rounded-full border border-[#C5A24E]/25 border-t-[#C5A24E]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <KawungSingleUnit size={24} />
                  </div>
                </div>
                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="font-[family-name:var(--font-display)] text-2xl font-normal text-[#F0F0EF] sm:text-3xl"
                >
                  Transmitting Your Inquiry
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="mt-2 text-xs uppercase tracking-[0.2em] text-[#C5A24E]"
                >
                  Direct Concierge Desk · Preparing Your Personal Dossier
                </motion.p>
                <div className="mt-6 h-0.5 w-48 overflow-hidden bg-[#103B32]">
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-24 bg-gradient-to-r from-transparent via-[#C5A24E] to-transparent"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">

            <div className="grid gap-5 sm:grid-cols-2">
              <ReluxField id="field-name" label="Full Name" required error={errors.name}>
                <input
                  id="field-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  onBlur={() => handleBlur("name")}
                  placeholder="e.g. Ratna Wijaya…"
                  className={reluxInputClasses}
                />
              </ReluxField>

              <ReluxField
                id="field-email"
                label="Email Address"
                required
                error={errors.email}
              >
                <input
                  id="field-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  aria-invalid={Boolean(errors.email)}
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  onBlur={() => handleBlur("email")}
                  placeholder="name@company.com…"
                  className={reluxInputClasses}
                />
              </ReluxField>

              <ReluxField
                id="field-phone"
                label="Phone / WhatsApp"
                required
                error={errors.phone}
              >
                <input
                  id="field-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={Boolean(errors.phone)}
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  onBlur={() => handleBlur("phone")}
                  placeholder="+62 812 3456 7890…"
                  className={reluxInputClasses}
                />
              </ReluxField>

              <ReluxField id="field-countryCity" label="Country / City">
                <input
                  id="field-countryCity"
                  name="countryCity"
                  type="text"
                  autoComplete="address-level2"
                  value={form.countryCity}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, countryCity: e.target.value }))
                  }
                  placeholder="e.g. Jakarta, Indonesia…"
                  className={reluxInputClasses}
                />
              </ReluxField>

              <ReluxField id="field-travelDate" label="Preferred Travel Date">
                <input
                  id="field-travelDate"
                  name="travelDate"
                  type="date"
                  min={todayIso || undefined}
                  value={form.travelDate}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, travelDate: e.target.value }))
                  }
                  className={reluxInputClasses}
                />
              </ReluxField>

              <ReluxField id="field-passengers" label="Number of Passengers">
                <ReluxSelect
                  id="field-passengers"
                  name="passengers"
                  value={form.passengers}
                  placeholder="Select passenger count…"
                  options={PASSENGER_OPTIONS}
                  onChange={(val) => setForm((p) => ({ ...p, passengers: val }))}
                />
              </ReluxField>

              <ReluxField id="field-preferredCabin" label="Preferred Class / Cabin">
                <ReluxSelect
                  id="field-preferredCabin"
                  name="preferredCabin"
                  value={form.preferredCabin}
                  placeholder="Select cabin class…"
                  options={CABIN_OPTIONS}
                  onChange={(val) =>
                    setForm((p) => ({ ...p, preferredCabin: val }))
                  }
                />
              </ReluxField>

              <ReluxField id="field-journeyType" label="Type of Journey">
                <ReluxSelect
                  id="field-journeyType"
                  name="journeyType"
                  value={form.journeyType}
                  placeholder="Select journey type…"
                  options={JOURNEY_OPTIONS}
                  onChange={(val) =>
                    setForm((p) => ({ ...p, journeyType: val }))
                  }
                />
              </ReluxField>

              <div className="sm:col-span-2">
                <ReluxField
                  id="field-estimatedPlan"
                  label="Estimated Travel Plan / Corridor"
                >
                  <input
                    id="field-estimatedPlan"
                    name="estimatedPlan"
                    type="text"
                    value={form.estimatedPlan}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        estimatedPlan: e.target.value,
                      }))
                    }
                    placeholder="e.g. Southern Corridor (Jakarta – Yogyakarta – Surabaya), Q4 2026…"
                    className={reluxInputClasses}
                  />
                </ReluxField>
              </div>

              <ReluxField id="field-preferredContact" label="Preferred Contact Method">
                <ReluxSelect
                  id="field-preferredContact"
                  name="preferredContact"
                  value={form.preferredContact}
                  placeholder="Select contact method…"
                  options={CONTACT_OPTIONS}
                  onChange={(val) =>
                    setForm((p) => ({ ...p, preferredContact: val }))
                  }
                />
              </ReluxField>

              <ReluxField id="field-specialRequirements" label="Special Requirements">
                <input
                  id="field-specialRequirements"
                  name="specialRequirements"
                  type="text"
                  value={form.specialRequirements}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      specialRequirements: e.target.value,
                    }))
                  }
                  placeholder="Dietary notes, celebration, mobility assistance…"
                  className={reluxInputClasses}
                />
              </ReluxField>

              <div className="sm:col-span-2">
                <ReluxField id="field-message" label="Message / Questions">
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Share any itinerary questions or bespoke charter requests…"
                    className={reluxInputClasses}
                  />
                </ReluxField>
              </div>
            </div>

            {/* Mandatory Privacy Consent (UU PDP No. 27/2022 compliance) */}
            <div className="rounded-none border border-[#C5A24E]/30 bg-[#051814]/65 p-4">
              <label
                htmlFor="field-consent"
                className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#D7E2DE]"
              >
                <input
                  id="field-consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  aria-invalid={Boolean(errors.consent)}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setForm((p) => ({ ...p, consent: checked }));
                    if (checked) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.consent;
                        return next;
                      });
                    }
                  }}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-none border-[#C5A24E]/60 bg-[#092620] accent-[#C5A24E]"
                />
                <span>
                  I agree to be contacted by the KAI The Nusantara Explorer
                  team and consent to the processing of my personal data for
                  travel inquiry follow-up in accordance with Indonesia’s
                  Personal Data Protection Law (UU No. 27/2022) and the{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline decoration-[#C5A24E]/70 underline-offset-2 hover:text-[#DFC378]"
                  >
                    Privacy Policy
                  </Link>
                  . <span className="text-[#DFC378]">*</span>
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-2 pl-8 text-xs font-medium text-[#FCA5A5]">
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#C5A24E]/20 pt-6 sm:flex-row">
              <p className="flex items-center gap-2 text-xs text-[#9AB3AC]">
                <Shield className="size-4 text-[#C5A24E]" aria-hidden="true" />
                <span>
                  Private concierge consultation · Personal quotation prepared upon review.
                </span>
              </p>

              <ReluxButton
                type="submit"
                variant="gold"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto sm:min-w-[210px]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    <span>Sending Inquiry…</span>
                  </>
                ) : (
                  <span>Send Inquiry</span>
                )}
              </ReluxButton>
            </div>
          </form>
        </LuxuryReveal>
      </div>
    </section>
  );
}
