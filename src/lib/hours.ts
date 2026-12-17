// Helpers that turn the shop's details into text for the pages.
import type { DayKey, DayHours, Shop } from "../types";

export const DAYS: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const DAY_NAMES: Record<DayKey, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
  fri: "Friday", sat: "Saturday", sun: "Sunday",
};

// "09:00" → "9 am", "19:30" → "7:30 pm", "12:00" → "12 pm"
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h < 12 ? "am" : "pm";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

// ["09:00", "19:00"] → "9 am – 7 pm", null → "Closed"
export function formatDay(day: DayHours): string {
  return day ? `${formatTime(day[0])} – ${formatTime(day[1])}` : "Closed";
}

// "2026-12-24" → "Thu, Dec 24". Read as a plain calendar date, so no time zone can move it a day.
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" })
    .format(new Date(Date.UTC(year, month - 1, day)));
}

export interface HoursRow {
  days: DayKey[];   // which days this row covers, e.g. mon to fri
  label: string;    // "Monday – Friday"
  short: string;    // "Mon–Fri"
  time: string;     // "9 am – 7 pm" or "Closed"
}

// Joins days in a row that have the same hours, so the table reads
// "Monday – Friday" instead of repeating the same time five times.
export function groupedHours(hours: Shop["hours"]): HoursRow[] {
  const rows: HoursRow[] = [];
  for (const day of DAYS) {
    const time = formatDay(hours[day]);
    const last = rows.at(-1);
    if (last && last.time === time) last.days.push(day);
    else rows.push({ days: [day], label: "", short: "", time });
  }
  for (const row of rows) {
    const first = row.days[0];
    const end = row.days.at(-1)!;
    const name = (d: DayKey) => DAY_NAMES[d];
    const abbr = (d: DayKey) => DAY_NAMES[d].slice(0, 3);
    row.label = row.days.length === 1 ? name(first) : `${name(first)} – ${name(end)}`;
    row.short = row.days.length === 1 ? abbr(first) : `${abbr(first)}–${abbr(end)}`;
  }
  return rows;
}

// "Open 7 days a week", "Open 6 days a week" and so on
export function daysOpenText(hours: Shop["hours"]): string {
  const open = DAYS.filter((d) => hours[d] !== null).length;
  return open === 7 ? "Open 7 days a week" : `Open ${open} days a week`;
}

export function oneLineAddress(address: Shop["address"]): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

// A Google Maps link that starts directions to the shop. On phones it opens the Maps app.
export function directionsUrl(address: Shop["address"]): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(oneLineAddress(address))}`;
}
