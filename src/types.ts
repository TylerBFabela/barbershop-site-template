// The shape of every shop's content. A shop's version must fill in every field that has no "?".
// If something required is missing or misspelled, the build stops with an error that names it.

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

// Opening and closing time in 24-hour "HH:MM" form, or null when the shop is closed that day.
export type DayHours = [open: string, close: string] | null;

export type IconName = "phone" | "pin" | "clock" | "walk" | "card" | "people" | "camera" | "scissors";

export interface Shop {
  demo: boolean;                     // true shows a "made-up business" note in the footer
  name: string;
  established?: string;              // year, shown under the name
  tagline: string;                   // the big headline on the home page
  intro: string;                     // one or two sentences under the headline
  phone: { display: string; tel: string };
  address: { street: string; city: string; state: string; zip: string; parking?: string };
  timeZone: string;                  // the shop's time zone, so "Open now" is right for every visitor
  hours: Record<DayKey, DayHours>;
  holidays?: SpecialDay[];           // days with different hours, like holidays; each hides itself once it's past
  facts: { icon: IconName; text: string }[];   // short facts in the strip under the banner
  payments: string;                  // shown in the footer and on the Services page
  paymentNote?: string;              // optional line under it on the Services page, like how tips work
  social: { label: string; url: string }[];
  about: { heading: string; paragraphs: string[] };
  notice?: Notice;                   // optional bar above the header; leave it out and there's no bar
}

// A day with different hours than usual, like a holiday. hours: null means closed all day.
export interface SpecialDay {
  date: string;                      // "YYYY-MM-DD"
  name: string;                      // like "Christmas Day"
  hours: DayHours;
}

// A short, temporary message shown in a thin bar at the top of every page.
export interface Notice {
  text: string;                            // one short sentence
  link?: { label: string; href: string };  // optional link after the text
  showUntil?: string;                      // "YYYY-MM-DD": the last day to show it, in the shop's time zone
}

export interface Service {
  name: string;
  price: string;
  note?: string;
  popular?: boolean;                 // true also shows it on the home page; pick about four
}

export interface ServiceGroup {
  title: string;
  items: Service[];
}

export interface Barber {
  name: string;                      // first name only is fine
  specialty: string;
  days?: string;                     // usual days, like "Monday to Friday". Leave it out if it changes week to week
  since?: string;                    // the year they started cutting hair, like "2009"
  languages?: string;                // like "English and Spanish"
}

// One question and answer for "Good to know" on the Hours & Location page
export interface Question {
  question: string;
  answer: string;
}

// Until a real photo is added, every photo is a labeled placeholder that says what belongs there.
export type PhotoShape = "square" | "wide" | "portrait";

export interface Photo {
  description: string;               // what the photo shows; also read aloud by screen readers
  shape: PhotoShape;
  caption?: string;                  // short label under the photo, like "Skin fade"
  barber?: string;                   // who did the cut, shown after the caption
}

// A group of photos on the Gallery page, like "Fades & tapers"
export interface PhotoGroup {
  title: string;
  photos: Photo[];
}
