import { formatPKR, site } from "@/lib/site";

/** Booking rules shared by the form (browser) and the server action. */

const TIME_ZONE = "Asia/Karachi";

/** Every service from the services list, as "Category: Name". */
export function bookableServices() {
  return site.menu.categories.map((c) => ({
    category: c.name,
    options: c.items.map((i) => ({
      value: `${c.name}: ${i.name}`,
      label: `${i.name} (${i.priceNote ? `${i.priceNote} ` : ""}${formatPKR(i.price)})`,
    })),
  }));
}

export function isValidService(value: string) {
  return bookableServices().some((c) => c.options.some((o) => o.value === value));
}

/** Today's date in Karachi as "YYYY-MM-DD" (works the same on the server and in the browser). */
export function todayISO(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** Current time in Karachi as "HH:MM". */
export function nowTime(now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
}

export function addDaysISO(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function weekday(iso: string) {
  return new Date(`${iso}T00:00:00Z`).getUTCDay();
}

export function lastBookableDate() {
  return addDaysISO(todayISO(), site.booking.maxDaysAhead);
}

/** Free slots for a date: none if closed, out of range, or already passed today. */
export function slotsFor(iso: string, now = new Date()): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return [];
  const today = todayISO(now);
  if (iso < today || iso > addDaysISO(today, site.booking.maxDaysAhead)) return [];
  const day = weekday(iso);
  if (site.booking.closedWeekdays?.includes(day)) return [];
  const slots = site.booking.weekdaySlots?.[day] ?? site.booking.timeSlots;
  if (iso !== today) return slots;
  const current = nowTime(now);
  return slots.filter((t) => t > current);
}

/** "14:30" -> "2:30 PM" */
export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "2026-12-08" -> "Tue, 8 Dec 2026" */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
