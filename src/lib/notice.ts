// Helpers for the notice bar. Used both when the site is built and in the visitor's browser.

// Today's date at the shop as "YYYY-MM-DD". The Canadian English date format is exactly that shape.
export function todayAt(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

// A notice shows through the end of its showUntil day, then it's expired.
export function noticeExpired(showUntil: string | undefined, timeZone: string, now = new Date()): boolean {
  return showUntil !== undefined && todayAt(timeZone, now) > showUntil;
}
