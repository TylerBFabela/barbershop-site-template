import type { Shop } from "../types";

// Everything visitors read about the shop. For a real shop, replace every demo value and set demo to false.
export const shop: Shop = {
  demo: true,
  name: "Demo Barber Co.",
  established: "1998",
  tagline: "Good haircuts at honest prices.",           // one short sentence, under 8 words
  intro:
    "A neighborhood barbershop since 1998. Classic cuts, fades, beard trims and hot-towel shaves, from first haircuts to longtime regulars.",
  phone: { display: "(925) 555-0142", tel: "+19255550142" },   // 555-0100 to 555-0199 are reserved for fiction
  address: {
    street: "123 Example Street",
    city: "Anytown",
    state: "CA",
    zip: "94000",
    parking: "Free parking behind the building",
  },
  timeZone: "America/Los_Angeles",
  hours: {
    mon: ["09:00", "19:00"],
    tue: ["09:00", "19:00"],
    wed: ["09:00", "19:00"],
    thu: ["09:00", "19:00"],
    fri: ["09:00", "19:00"],
    sat: ["09:00", "17:00"],
    sun: ["10:00", "16:00"],
  },
  // Days with different hours, like holidays. On those days "Open now" uses these hours instead,
  // and they're listed under the usual hours. Each one hides itself once its date has passed.
  holidays: [
    { date: "2026-12-24", name: "Christmas Eve", hours: ["09:00", "14:00"] },
    { date: "2026-12-25", name: "Christmas Day", hours: null },
    { date: "2026-12-31", name: "New Year's Eve", hours: ["09:00", "15:00"] },
    { date: "2027-01-01", name: "New Year's Day", hours: null },
  ],
  facts: [
    { icon: "walk", text: "No appointment needed" },
    { icon: "people", text: "All ages welcome" },
    { icon: "card", text: "Cash & cards" },
  ],
  payments: "Cash, Visa, Mastercard, Amex, Apple Pay",
  paymentNote: "Tips are welcome in cash or on the card reader.",
  social: [
    { label: "Instagram", url: "https://www.instagram.com/" },
    { label: "Google reviews", url: "https://www.google.com/maps" },
    { label: "Yelp", url: "https://www.yelp.com/" },
  ],
  about: {
    heading: "Same chairs, same barbers, same neighborhood.",
    paragraphs: [
      "Demo Barber Co. has cut hair on Example Street since 1998. Most of our customers have been coming for years, and many bring their kids and grandkids now.",
      "We keep things simple: walk in, take a seat, and get a good haircut at a fair price.",
    ],
  },

  // The thin bar above the header, for temporary news. Delete this whole block to turn it off.
  // With showUntil, the bar hides itself after that day. Example for the holidays:
  //   notice: {
  //     text: "Closed Dec 25 and Jan 1. Regular hours the rest of the holidays.",
  //     link: { label: "See hours", href: "/location/#hours" },
  //     showUntil: "2027-01-01",
  //   },
  notice: {
    text: "Now hiring: an experienced barber, full or part time.",
    link: { label: "Stop by the shop", href: "/location/" },
  },
};
