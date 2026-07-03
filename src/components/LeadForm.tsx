"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { interestOptions } from "@/lib/constants";
import { validateLeadForm, type LeadFormErrors, type LeadFormValues } from "@/lib/validation";

const initialValues: LeadFormValues = {
  fullName: "",
  email: "",
  phone: "",
  interest: ""
};

export function LeadForm() {
  const [values, setValues] = useState<LeadFormValues>(initialValues);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [message, setMessage] = useState(
    "Tell us a little about your interest and we will follow up with the right next step."
  );

  const updateField = <K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLeadForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setMessage("Submitting your request...");

    try {
      const webhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;
      const payload = {
        ...values,
        source: "VitalSense landing page",
        submittedAt: new Date().toISOString()
      };

      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Webhook request failed.");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }

      setStatus("success");
      setMessage("Thanks. Your details are in, and the VitalSense team will follow up soon.");
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("idle");
      setMessage("We could not submit just now. Please try again in a moment.");
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-5 xl:grid-cols-[1.02fr_0.98fr]">
        <Card className="overflow-hidden border border-border/60 p-6 sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
              Lead capture
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Join the early access list for VitalSense.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Share your details and we&apos;ll send product updates, demo access, or a direct
              consultation depending on what you need.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              "Clear validation",
              "Webhook ready",
              "Local fallback demo"
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-border/60 bg-background/80 px-4 py-4 text-sm font-medium text-foreground shadow-soft"
              >
                {item}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                id="fullName"
                label="Full name"
                error={errors.fullName}
                required
              >
                <input
                  id="fullName"
                  value={values.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  className="field-input"
                  placeholder="Alex Morgan"
                />
              </Field>

              <Field id="email" label="Email" error={errors.email} required>
                <input
                  id="email"
                  value={values.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="field-input"
                  placeholder="alex@company.com"
                />
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field id="phone" label="Phone number" error={errors.phone} required>
                <input
                  id="phone"
                  value={values.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className="field-input"
                  placeholder="+1 (555) 123-4567"
                />
              </Field>

              <Field id="interest" label="Interest option" error={errors.interest} required>
                <select
                  id="interest"
                  value={values.interest}
                  onChange={(event) => updateField("interest", event.target.value)}
                  name="interest"
                  aria-invalid={Boolean(errors.interest)}
                  aria-describedby={errors.interest ? "interest-error" : undefined}
                  className="field-input"
                >
                  <option value="">Select an option</option>
                  {interestOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" className="px-6 sm:min-w-56" disabled={status === "submitting"}>
                {status === "submitting" ? "Submitting..." : "Request access"}
              </Button>
              <p className="text-sm leading-6 text-muted" aria-live="polite">
                {message}
              </p>
            </div>

            {status === "success" ? (
              <div
                role="status"
                className="rounded-[24px] border border-emerald-300/40 bg-emerald-500/10 p-4 text-sm leading-7 text-emerald-800 dark:text-emerald-200"
              >
                Success. A confirmation message is ready, and the demo form has been submitted.
              </div>
            ) : null}
          </form>
        </Card>

        <aside className="grid gap-5">
          <Card className="border border-border/60 bg-[linear-gradient(180deg,rgba(34,211,238,0.12),rgba(255,255,255,0.84))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(34,211,238,0.14),rgba(15,23,42,0.92))]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
              What happens next
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
              <p>We validate each submission before it leaves the page.</p>
              <p>If a webhook is configured, the lead is sent as JSON.</p>
              <p>If not, the demo simulates a successful submission locally.</p>
            </div>
          </Card>

          <Card className="border border-border/60 p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-accent">
              Trust note
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              Conversion-focused, but still respectful of the user.
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              The form stays lightweight, mobile-friendly, and easy to complete on any device.
            </p>
          </Card>

          <Card className="border border-border/60 bg-[linear-gradient(180deg,rgba(52,211,153,0.12),rgba(255,255,255,0.82))] p-6 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(52,211,153,0.14),rgba(15,23,42,0.9))]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-mint">
              Deployment ready
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Set <code className="rounded bg-black/5 px-2 py-1 text-xs dark:bg-white/10">NEXT_PUBLIC_LEAD_WEBHOOK_URL</code>{" "}
              for real submissions. Without it, the page still demonstrates the full user flow.
            </p>
          </Card>
        </aside>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  required,
  children
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <label htmlFor={id} className="grid gap-2 text-sm font-medium text-foreground">
      <span className="flex items-center gap-1.5">
        {label}
        {required ? <span className="text-accent">*</span> : null}
      </span>
      {children}
      {error ? (
        <span id={errorId} role="alert" className="text-sm font-normal text-red-600 dark:text-red-400">
          {error}
        </span>
      ) : null}
    </label>
  );
}
