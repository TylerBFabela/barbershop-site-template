// Runs in the visitor's browser. Uses the shop's own time zone, so someone looking at the site
// from another state still sees whether the shop is open right now.
//  - Fills in "Open now · until 7 pm" or "Closed · opens tomorrow at 9 am", using holiday hours on holidays
//  - Highlights today's row in the hours table, and hides holidays that have passed
import { DAYS, formatDate, formatTime } from "../lib/hours";
import type { DayHours, DayKey, Shop, SpecialDay } from "../types";

const DAY_NAMES: Record<DayKey, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
  fri: "Friday", sat: "Saturday", sun: "Sunday",
};

// What day, date ("YYYY-MM-DD") and minute it is right now at the shop
function nowAtShop(timeZone: string): { day: DayKey; date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = part("weekday").slice(0, 3).toLowerCase() as DayKey;
  return {
    day,
    date: `${part("year")}-${part("month")}-${part("day")}`,
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  };
}

// The date and weekday a number of days after a "YYYY-MM-DD" date. Plain calendar math, no time zones.
function addDays(date: string, days: number): { date: string; day: DayKey } {
  const [year, month, day] = date.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return { date: next.toISOString().slice(0, 10), day: DAYS[(next.getUTCDay() + 6) % 7] };
}

// A holiday's hours if the date is one, otherwise the usual hours for that day of the week
function hoursOn(date: string, day: DayKey, hours: Shop["hours"], holidays: SpecialDay[]): DayHours {
  const holiday = holidays.find((h) => h.date === date);
  return holiday ? holiday.hours : hours[day];
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

function statusText(hours: Shop["hours"], holidays: SpecialDay[], timeZone: string): { open: boolean; text: string } {
  const now = nowAtShop(timeZone);
  const today = hoursOn(now.date, now.day, hours, holidays);

  if (today && now.minutes >= toMinutes(today[0]) && now.minutes < toMinutes(today[1])) {
    return { open: true, text: `Open now · until ${formatTime(today[1])}` };
  }
  if (today && now.minutes < toMinutes(today[0])) {
    return { open: false, text: `Closed · opens today at ${formatTime(today[0])}` };
  }

  // Look ahead for the next day the shop opens. Two weeks covers even a long holiday closure.
  for (let ahead = 1; ahead <= 14; ahead++) {
    const { date, day } = addDays(now.date, ahead);
    const next = hoursOn(date, day, hours, holidays);
    if (next) {
      const when = ahead === 1 ? "tomorrow" : ahead < 7 ? DAY_NAMES[day] : formatDate(date);
      return { open: false, text: `Closed · opens ${when} at ${formatTime(next[0])}` };
    }
  }
  return { open: false, text: "Closed" };
}

function markToday(row: HTMLElement, isToday: boolean) {
  row.classList.toggle("today", isToday);
  if (isToday) row.setAttribute("aria-current", "date");
  else row.removeAttribute("aria-current");
}

function update() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-open-status]")) {
    const hours = JSON.parse(el.dataset.hours ?? "{}") as Shop["hours"];
    const holidays = JSON.parse(el.dataset.holidays ?? "[]") as SpecialDay[];
    const status = statusText(hours, holidays, el.dataset.timeZone ?? "UTC");
    el.dataset.state = status.open ? "open" : "closed";
    const text = el.querySelector(".status-text");
    if (text) text.textContent = status.text;
  }

  for (const block of document.querySelectorAll<HTMLElement>("[data-hours-table]")) {
    const now = nowAtShop(block.dataset.timeZone ?? "UTC");
    const holidayRows = [...block.querySelectorAll<HTMLElement>("tr[data-date]")];
    const holidayToday = holidayRows.some((row) => row.dataset.date === now.date);

    // On a holiday, the holiday's row is today's row, not the usual weekday row
    for (const row of block.querySelectorAll<HTMLElement>("tr[data-days]")) {
      markToday(row, !holidayToday && (row.dataset.days?.split(" ").includes(now.day) ?? false));
    }
    for (const row of holidayRows) {
      row.hidden = (row.dataset.date ?? "") < now.date;
      markToday(row, row.dataset.date === now.date);
    }

    // Once every holiday in the list has passed, hide the whole list
    const list = block.querySelector<HTMLElement>("[data-holiday-list]");
    if (list) list.hidden = holidayRows.every((row) => row.hidden);
  }
}

update();
setInterval(update, 60_000); // keep it right if the page stays open past opening or closing time
