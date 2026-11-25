"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, Shield } from "lucide-react";
import { DoubleGoldDivider } from "@/components/brand/KawungPattern";
import {
  ReluxButton,
  ReluxField,
  reluxInputClasses,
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

/**
 * Inquiry Form Section (Fixes Audit #4):
 * - Includes ALL Brief Page 8 fields (Customer, Travel Plan, Additional)
 * - Clearly marks Required vs Optional fields
 * - Adds mandatory Indonesia UU PDP No. 27/2022 Privacy Consent checkbox
 * - Focusable error summary + inline validation + Thank-you acknowledgement view
 */
export function InquirySection({ preselectedCabin }: InquirySectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [todayIso, setTodayIso] = useState<string>("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTodayIso(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (preselectedCabin) {
      setForm((prev) => ({ ...prev, preferredCabin: preselectedCabin }));
      setSubmittedRef(null);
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
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Simulate lead capture submission (Phase 1 static exploration; wire to Business CRM/API at launch)
    setTimeout(() => {
      const code = `NUSEX-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      setSubmitting(false);
      setSubmittedRef(code);
    }, 650);
  };

  const errorEntries = Object.entries(errors) as Array<[keyof FormState, string]>;

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="border-t border-[#C5A24E]/30 bg-[#103B32] py-20 text-[#F0F0EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <img
            src="/brand/wordmark-gold.png"
            alt="The Nusantara Explorer"
            width={340}
            height={26}
            className="mx-auto mb-5 h-5 w-auto object-contain"
          />
          <h2
            id="inquiry-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-normal leading-tight text-[#F0F0EF] sm:text-4xl lg:text-5xl"
          >
            Plan Your Journey
          </h2>
          <DoubleGoldDivider className="mx-auto my-6 max-w-xs" />
          <p className="text-base text-[#D7E2DE]">
            Share your travel plan below. Our Business concierge will review
            your preferences, prepare a bespoke quotation, and reach out via
            your preferred contact channel.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-[#C5A24E]/35 bg-[#092620]/90 p-6 sm:p-10">
          {submittedRef ? (
            /* Thank-you acknowledgement view per Brief Page 9 */
            <div
              role="status"
              aria-live="polite"
              className="py-6 text-center sm:py-8"
            >
              <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-[#C5A24E] bg-[#103B32] text-[#C5A24E]">
                <CheckCircle2 className="size-7" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-medium uppercase tracking-widest text-[#C5A24E]">
                Inquiry Recorded · Reference {submittedRef}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-normal text-[#F0F0EF]">
                Thank You, {form.name}
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#D7E2DE]">
                We have received your travel plan
                {form.preferredCabin ? ` for ${form.preferredCabin}` : ""}. An
                acknowledgement is prepared for{" "}
                <span className="font-medium text-[#F0F0EF]">{form.email}</span>
                , and our Business team will follow up via{" "}
                <span className="font-medium text-[#DFC378]">
                  {form.preferredContact}
                </span>
                .
              </p>

              <div className="mx-auto mt-8 max-w-xl rounded-xl border border-[#C5A24E]/25 bg-[#051814]/70 p-5 text-left text-xs text-[#C7D4cf]">
                <p className="font-semibold uppercase tracking-wider text-[#C5A24E]">
                  What Happens Next
                </p>
                <ol className="mt-3 space-y-2">
                  <li>1. Business team reviews your preferred route, dates, and suite tier.</li>
                  <li>2. You receive a personal response via {form.preferredContact} with tailored availability &amp; quotation.</li>
                  <li>3. Reservation &amp; payment are finalized directly with our Business concierge.</li>
                </ol>
              </div>

              <div className="mt-8">
                <ReluxButton
                  variant="outline-gold"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmittedRef(null);
                  }}
                >
                  Submit Another Inquiry
                </ReluxButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Focusable Error Summary */}
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="form-error-summary-title"
                  className="rounded-xl border border-[#F87171]/60 bg-[#450A0A]/60 p-4 text-sm text-[#FEE2E2]"
                >
                  <p id="form-error-summary-title" className="font-semibold">
                    Please review the following fields before sending your inquiry:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a
                          href={`#field-${field}`}
                          className="underline hover:text-white"
                        >
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Group 1: Customer Details */}
              <div>
                <h3 className="mb-4 border-b border-[#C5A24E]/25 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                  01 · Customer Information
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <ReluxField
                    id="field-name"
                    label="Full Name"
                    required
                    error={errors.name}
                  >
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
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
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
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
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      onBlur={() => handleBlur("phone")}
                      placeholder="+62 812 3456 7890…"
                      className={reluxInputClasses}
                    />
                  </ReluxField>

                  <ReluxField
                    id="field-countryCity"
                    label="Country / City"
                    optional
                  >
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
                </div>
              </div>

              {/* Group 2: Travel Plan */}
              <div>
                <h3 className="mb-4 border-b border-[#C5A24E]/25 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                  02 · Travel Plan
                </h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <ReluxField
                    id="field-travelDate"
                    label="Preferred Travel Date"
                    optional
                  >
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

                  <ReluxField
                    id="field-passengers"
                    label="Number of Passengers"
                    optional
                  >
                    <select
                      id="field-passengers"
                      name="passengers"
                      value={form.passengers}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, passengers: e.target.value }))
                      }
                      className={reluxInputClasses}
                    >
                      <option value="">Select passenger count…</option>
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests">2 Guests</option>
                      <option value="3–6 Guests (Small Group)">
                        3–6 Guests (Small Group)
                      </option>
                      <option value="7–20 Guests (Private Party)">
                        7–20 Guests (Private Party)
                      </option>
                      <option value="21+ Guests (Full / Multi-Coach Charter)">
                        21+ Guests (Full / Multi-Coach Charter)
                      </option>
                    </select>
                  </ReluxField>

                  <ReluxField
                    id="field-preferredCabin"
                    label="Preferred Class / Cabin"
                    optional
                  >
                    <select
                      id="field-preferredCabin"
                      name="preferredCabin"
                      value={form.preferredCabin}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          preferredCabin: e.target.value,
                        }))
                      }
                      className={reluxInputClasses}
                    >
                      <option value="">Select cabin class…</option>
                      <option value="Compact Class">Compact Class</option>
                      <option value="Advance Class">Advance Class</option>
                      <option value="Signature Class">Signature Class</option>
                      <option value="Mixed / Need Recommendation">
                        Mixed / Need Recommendation
                      </option>
                    </select>
                  </ReluxField>

                  <ReluxField
                    id="field-journeyType"
                    label="Type of Journey"
                    optional
                  >
                    <select
                      id="field-journeyType"
                      name="journeyType"
                      value={form.journeyType}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, journeyType: e.target.value }))
                      }
                      className={reluxInputClasses}
                    >
                      <option value="">Select journey type…</option>
                      <option value="Curated Open Trip">
                        Curated Open Trip
                      </option>
                      <option value="Private / Family Charter">
                        Private / Family Charter
                      </option>
                      <option value="Corporate / Diplomatic Charter">
                        Corporate / Diplomatic Charter
                      </option>
                    </select>
                  </ReluxField>

                  <div className="sm:col-span-2">
                    <ReluxField
                      id="field-estimatedPlan"
                      label="Estimated Travel Plan / Corridor"
                      optional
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
                </div>
              </div>

              {/* Group 3: Additional Details */}
              <div>
                <h3 className="mb-4 border-b border-[#C5A24E]/25 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A24E]">
                  03 · Additional Preferences
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <ReluxField
                    id="field-preferredContact"
                    label="Preferred Contact Method"
                    optional
                  >
                    <select
                      id="field-preferredContact"
                      name="preferredContact"
                      value={form.preferredContact}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          preferredContact: e.target.value,
                        }))
                      }
                      className={reluxInputClasses}
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Email">Email</option>
                      <option value="Phone Call">Phone Call</option>
                    </select>
                  </ReluxField>

                  <ReluxField
                    id="field-specialRequirements"
                    label="Special Requirements"
                    optional
                  >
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
                    <ReluxField
                      id="field-message"
                      label="Message / Questions"
                      optional
                    >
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
              </div>

              {/* Mandatory Privacy Consent (UU PDP No. 27/2022 compliance) */}
              <div className="rounded-xl border border-[#C5A24E]/30 bg-[#051814]/65 p-4">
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
                    className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-[#C5A24E]/60 bg-[#092620] accent-[#C5A24E]"
                  />
                  <span>
                    I agree to be contacted by the KAI The Nusantara Explorer
                    team and consent to the processing of my personal data for
                    travel inquiry follow-up in accordance with Indonesia’s
                    Personal Data Protection Law (UU No. 27/2022) and the{" "}
                    <a
                      href="#footer"
                      className="underline decoration-[#C5A24E]/70 underline-offset-2 hover:text-[#DFC378]"
                    >
                      Privacy Policy [TBC]
                    </a>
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
                    Phase 1 concierge inquiry · No instant payment collected
                    online.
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
          )}
        </div>
      </div>
    </section>
  );
}
