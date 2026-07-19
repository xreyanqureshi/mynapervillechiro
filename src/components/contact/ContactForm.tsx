"use client";

import { useState } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const SERVICES = ["Chiropractic", "Dry Needling", "Rehabilitation", "Myofascial Release", "Not sure yet"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Lightweight client validation.
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!data.message?.trim()) next.message = "Let us know how we can help.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-3xl border border-copper-500/30 bg-copper-50/60 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-copper-600" aria-hidden />
        <h3 className="font-display text-2xl text-navy-900">Message sent — thank you!</h3>
        <p className="max-w-sm text-navy-600">
          We&apos;ll get back to you within one business day. Need to be seen sooner? Call us at{" "}
          <a href="tel:+16302164944" className="font-semibold text-copper-700 underline">
            (630) 216-4944
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldClass = (name: string) =>
    cn(
      "w-full rounded-xl border bg-stone-50 px-4 py-3 text-navy-900 placeholder:text-navy-500 transition-colors focus:border-copper-500 focus:outline-none focus:ring-2 focus:ring-copper-500/30",
      errors[name] ? "border-red-400" : "border-stone-300",
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" className={fieldClass("name")} placeholder="Jane Doe" />
        </Field>
        <Field label="Phone" name="phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass("phone")} placeholder="(630) 000-0000" />
        </Field>
      </div>

      <Field label="Email" name="email" error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" className={fieldClass("email")} placeholder="you@email.com" />
      </Field>

      <Field label="What are you interested in?" name="service">
        <select id="service" name="service" className={fieldClass("service")} defaultValue="">
          <option value="" disabled>
            Choose one…
          </option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field label="How can we help?" name="message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={cn(fieldClass("message"), "resize-y")}
          placeholder="Tell us a little about what's going on…"
        />
      </Field>

      {/* Honeypot for spam bots (hidden from people). */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-red-600" role="alert">
          <AlertCircle className="h-4 w-4" aria-hidden />
          Something went wrong. Please try again, or call us at (630) 216-4944.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper-600 px-8 py-4 font-semibold text-white shadow-soft transition-all duration-300 ease-spring hover:bg-copper-700 hover:shadow-glow disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
      <p className="text-xs text-navy-600">
        By submitting, you agree to be contacted about your inquiry. We&apos;ll never share your info.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-navy-800">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
