// Runs in the visitor's browser. Uses the shop's own time zone, so someone looking at the site
// from another state still sees whether the shop is open right now.
//  - Fills in "Open now · until 7 pm" or "Closed · opens tomorrow at 9 am"
//  - Highlights today's row in the hours table
import { DAYS, formatTime } from "../lib/hours";
import type { DayKey, Shop } from "../types";

const DAY_NAMES: Record<DayKey, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
  fri: "Friday", sat: "Saturday", sun: "Sunday",
};

// What day and minute it is right now at the shop
function nowAtShop(timeZone: string): { day: DayKey; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = part("weekday").slice(0, 3).toLowerCase() as DayKey;
  return { day, minutes: Number(part("hour")) * 60 + Number(part("minute")) };
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

function statusText(hours: Shop["hours"], timeZone: string): { open: boolean; text: string } {
  const now = nowAtShop(timeZone);
  const today = hours[now.day];

  if (today && now.minutes >= toMinutes(today[0]) && now.minutes < toMinutes(today[1])) {
    return { open: true, text: `Open now · until ${formatTime(today[1])}` };
  }
  if (today && now.minutes < toMinutes(today[0])) {
    return { open: false, text: `Closed · opens today at ${formatTime(today[0])}` };
  }

  // Look ahead for the next day the shop opens
  const start = DAYS.indexOf(now.day);
  for (let ahead = 1; ahead <= 7; ahead++) {
    const day = DAYS[(start + ahead) % 7];
    const next = hours[day];
    if (next) {
      const when = ahead === 1 ? "tomorrow" : DAY_NAMES[day];
      return { open: false, text: `Closed · opens ${when} at ${formatTime(next[0])}` };
    }
  }
  return { open: false, text: "Closed" };
}

function update() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-open-status]")) {
    const hours = JSON.parse(el.dataset.hours ?? "{}") as Shop["hours"];
    const status = statusText(hours, el.dataset.timeZone ?? "UTC");
    el.dataset.state = status.open ? "open" : "closed";
    const text = el.querySelector(".status-text");
    if (text) text.textContent = status.text;
  }

  for (const table of document.querySelectorAll<HTMLElement>("[data-hours-table]")) {
    const today = nowAtShop(table.dataset.timeZone ?? "UTC").day;
    for (const row of table.querySelectorAll<HTMLElement>("tr[data-days]")) {
      const isToday = row.dataset.days?.split(" ").includes(today) ?? false;
      row.classList.toggle("today", isToday);
      if (isToday) row.setAttribute("aria-current", "date");
      else row.removeAttribute("aria-current");
    }
  }
}

update();
setInterval(update, 60_000); // keep it right if the page stays open past opening or closing time
