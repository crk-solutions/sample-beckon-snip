"use client";

import { useActionState, useEffect, useState } from "react";
import { submitBooking, type BookingState } from "@/app/actions";
import { bookableServices, formatTime, lastBookableDate, slotsFor, todayISO } from "@/lib/booking";
import { phoneLink, site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const initial: BookingState = { status: "idle", message: "" };

const inputClass =
  "mt-1 w-full rounded-xl border border-ink/15 bg-bg px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-primary focus:ring-2 focus:ring-primary/25";

function FieldError({ text }: { text?: string }) {
  return text ? <span className="mt-1 block text-xs text-red-400">{text}</span> : null;
}

function Summary({ summary }: { summary: NonNullable<BookingState["summary"]> }) {
  return (
    <dl className="mx-auto mt-6 max-w-sm divide-y divide-ink/10 rounded-2xl border border-primary/30 text-left text-sm">
      {[
        ["Name", summary.name],
        ["Service", summary.service],
        ["Date", summary.date],
        ["Time", summary.time],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
          <dt className="text-ink/60">{k}</dt>
          <dd className="text-right font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BookingForm() {
  const [state, action, pending] = useActionState(submitBooking, initial);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState("");
  // The page is pre-built, so work out "today" in the browser, not at build time.
  const [range, setRange] = useState<{ min: string; max: string } | null>(null);
  useEffect(() => setRange({ min: todayISO(), max: lastBookableDate() }), []);
  const err = state.fieldErrors ?? {};
  const services = bookableServices();
  const slots = date ? slotsFor(date) : [];

  const done = state.status === "success" || state.status === "fallback";

  return (
    <section id="booking" className="bg-surface px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Book appointment" title={site.booking.heading} intro={site.booking.intro} />

        {done && state.summary ? (
          <div role="status" className="rounded-3xl border border-primary/25 bg-bg p-8 text-center shadow-xl shadow-black/30">
            <p className="font-display text-2xl font-bold text-primary">
              {state.status === "success" ? "Booking request received ✓" : "Almost done"}
            </p>
            <p className="mx-auto mt-2 max-w-md text-ink/75">{state.message}</p>
            <Summary summary={state.summary} />
            {state.whatsapp && (
              <a
                href={state.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-block rounded-full px-7 py-3.5 font-semibold transition hover:opacity-90 ${
                  state.status === "fallback" ? "bg-[#25D366] text-white" : "border border-primary/50 text-primary"
                }`}
              >
                {state.status === "fallback" ? "Send booking on WhatsApp" : "Message us on WhatsApp"}
              </a>
            )}
          </div>
        ) : (
          <form action={action} className="space-y-5 rounded-3xl border border-primary/20 bg-bg p-6 shadow-xl shadow-black/30 sm:p-8" noValidate>
            {/* Honeypot field, hidden from people */}
            <div className="hidden" aria-hidden>
              <label>
                Company <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name *
                <input name="name" defaultValue={state.values?.name} required autoComplete="name" className={inputClass} aria-invalid={!!err.name} />
                <FieldError text={err.name} />
              </label>
              <label className="block text-sm font-medium">
                Phone / WhatsApp *
                <input name="phone" type="tel" defaultValue={state.values?.phone} required autoComplete="tel" placeholder="03xx xxxxxxx" className={inputClass} aria-invalid={!!err.phone} />
                <FieldError text={err.phone} />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Service *
                <select name="service" required value={service} onChange={(e) => setService(e.target.value)} className={inputClass} aria-invalid={!!err.service}>
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {services.map((c) => (
                    <optgroup key={c.category} label={c.category}>
                      {c.options.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <FieldError text={err.service} />
              </label>
              <label className="block text-sm font-medium">
                Date *
                <input
                  name="date"
                  type="date"
                  required
                  min={range?.min}
                  max={range?.max}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime("");
                  }}
                  className={inputClass}
                  aria-invalid={!!err.date}
                />
                <FieldError text={err.date} />
              </label>
            </div>

            <fieldset>
              <legend className="text-sm font-medium">Time *</legend>
              {!date ? (
                <p className="mt-2 rounded-xl border border-dashed border-ink/15 px-4 py-3 text-sm text-ink/55">Pick a date to see available times.</p>
              ) : slots.length === 0 ? (
                <p className="mt-2 rounded-xl border border-dashed border-ink/15 px-4 py-3 text-sm text-ink/55">
                  No times left on this date. Please choose another day.
                </p>
              ) : (
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {slots.map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="radio" name="time" value={t} checked={time === t} onChange={() => setTime(t)} className="peer sr-only" />
                      <span className="block rounded-lg border border-ink/15 py-2 text-center text-sm transition peer-checked:border-primary peer-checked:bg-primary peer-checked:font-semibold peer-checked:text-primary-text peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 hover:border-primary/60">
                        {formatTime(t)}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              <FieldError text={err.time} />
            </fieldset>

            {state.status === "error" && (
              <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-primary px-6 py-3.5 font-semibold tracking-wide text-primary-text transition hover:opacity-90 disabled:opacity-60"
            >
              {pending ? "Booking…" : "Book Appointment"}
            </button>
            <p className="text-center text-xs text-ink/55">
              Prefer to talk?{" "}
              <a href={phoneLink()} className="underline hover:text-primary">
                Call {site.contact.phone}
              </a>{" "}
              or{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                message us on WhatsApp
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
