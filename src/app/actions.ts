"use server";

import { getSupabase } from "@/lib/supabase";
import { formatDate, formatTime, isValidService, slotsFor } from "@/lib/booking";
import { site, whatsappLink } from "@/lib/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "phone" | "message", string>>;
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: "Thank you! We'll get back to you soon." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!/^[+\d][\d\s-]{7,}$/.test(phone)) fieldErrors.phone = "Please enter a valid phone number.";
  if (message.length < 5) fieldErrors.message = "Please write a short message.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return {
      status: "error",
      message: "Our form isn't connected yet. Please message us on WhatsApp instead.",
    };
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: name.slice(0, 100),
    phone: phone.slice(0, 30),
    email: email ? email.slice(0, 150) : null,
    message: message.slice(0, 2000),
  });

  if (error) {
    console.error("contact_messages insert failed:", error.message);
    return { status: "error", message: "Sorry, something went wrong. Please try WhatsApp or call us." };
  }

  return { status: "success", message: "Thank you! We'll get back to you soon." };
}

/* ───────────────────────── Appointment booking ───────────────────────── */

export type BookingField = "name" | "phone" | "service" | "date" | "time";

export type BookingState = {
  /** "fallback" = form not connected to Supabase yet, so we hand over to WhatsApp. */
  status: "idle" | "success" | "error" | "fallback";
  message: string;
  fieldErrors?: Partial<Record<BookingField, string>>;
  /** Pre-filled WhatsApp link with the booking details. */
  whatsapp?: string;
  summary?: { name: string; service: string; date: string; time: string };
  /** What the visitor typed, so the form keeps it after an error. */
  values?: { name: string; phone: string };
};

export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: "Thank you! We'll confirm your appointment soon." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const time = String(formData.get("time") ?? "").trim();

  const fieldErrors: BookingState["fieldErrors"] = {};
  if (name.length < 2 || name.length > 100) fieldErrors.name = "Please enter your name.";
  if (!/^[+\d][\d\s-]{7,}$/.test(phone) || phone.length > 30) fieldErrors.phone = "Please enter a valid phone number.";
  if (!isValidService(service)) fieldErrors.service = "Please choose a service.";
  const slots = slotsFor(date);
  if (!slots.length) fieldErrors.date = "Please choose an open date within the next few weeks.";
  else if (!slots.includes(time)) fieldErrors.time = "Please choose an available time.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values: { name, phone } };
  }

  const summary = { name, service, date: formatDate(date), time: formatTime(time) };
  const whatsapp = whatsappLink(
    `Hi ${site.name}! I'd like to book an appointment.\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDate: ${summary.date}\nTime: ${summary.time}`,
  );

  const supabase = getSupabase();
  if (!supabase) {
    return {
      status: "fallback",
      message: "Tap below to send your booking to us on WhatsApp. They will reply to confirm your slot.",
      whatsapp,
      summary,
    };
  }

  const { error } = await supabase.from("appointments").insert({
    name: name.slice(0, 100),
    phone: phone.slice(0, 30),
    service: service.slice(0, 120),
    appointment_date: date,
    appointment_time: time,
  });

  if (error) {
    console.error("appointments insert failed:", error.message);
    return {
      status: "fallback",
      message: "Sorry, we couldn't save your booking. Please send it to us on WhatsApp instead.",
      whatsapp,
      summary,
    };
  }

  return {
    status: "success",
    message: "Your request is in. We'll confirm your slot on WhatsApp or by phone shortly.",
    whatsapp,
    summary,
  };
}
