"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { labels, site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const initial: ContactState = { status: "idle", message: "" };

const inputClass =
  "mt-1 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const err = state.fieldErrors ?? {};

  return (
    <section id="contact" className="bg-surface px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          intro={`Questions, bookings or bulk orders? Send us a message and we'll reply quickly, or ${labels.order.toLowerCase()}.`}
        />

        {state.status === "success" ? (
          <div role="status" className="rounded-3xl bg-bg p-8 text-center shadow-sm">
            <p className="font-display text-2xl font-bold">Message sent ✓</p>
            <p className="mt-2 text-ink/75">{state.message}</p>
          </div>
        ) : (
          <form action={action} className="space-y-4 rounded-3xl bg-bg p-6 shadow-sm sm:p-8" noValidate>
            {/* Honeypot field, hidden from people */}
            <div className="hidden" aria-hidden>
              <label>
                Company <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name *
                <input name="name" required autoComplete="name" className={inputClass} aria-invalid={!!err.name} />
                {err.name && <span className="mt-1 block text-xs text-red-700">{err.name}</span>}
              </label>
              <label className="block text-sm font-medium">
                Phone / WhatsApp *
                <input name="phone" type="tel" required autoComplete="tel" placeholder="03xx xxxxxxx" className={inputClass} aria-invalid={!!err.phone} />
                {err.phone && <span className="mt-1 block text-xs text-red-700">{err.phone}</span>}
              </label>
            </div>
            <label className="block text-sm font-medium">
              Email (optional)
              <input name="email" type="email" autoComplete="email" className={inputClass} />
            </label>
            <label className="block text-sm font-medium">
              Message *
              <textarea name="message" required rows={4} className={inputClass} aria-invalid={!!err.message} />
              {err.message && <span className="mt-1 block text-xs text-red-700">{err.message}</span>}
            </label>

            {state.status === "error" && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {state.message}{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Open WhatsApp
                </a>
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-text transition hover:opacity-90 disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send message"}
            </button>
            <p className="text-center text-xs text-ink/55">
              Or call us on{" "}
              <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`} className="underline">
                {site.contact.phone}
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
