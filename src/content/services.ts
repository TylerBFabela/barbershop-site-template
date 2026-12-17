import type { ServiceGroup } from "../types";

// The price list, in groups. Prices are text so they can say "from $18" or "$15+" when needed.
// popular: true also puts a service on the home page.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Haircuts",
    items: [
      { name: "Haircut", price: "$18", note: "Scissors or clippers, any style", popular: true },
      { name: "Skin fade", price: "$22", note: "Fade down to the skin, sharp line-up", popular: true },
      { name: "Kids (12 & under)", price: "$15", note: "Patient barbers, any style", popular: true },
      { name: "Seniors (65+)", price: "$15", note: "Monday to Thursday" },
    ],
  },
  {
    title: "Beard & shave",
    items: [
      { name: "Beard trim", price: "$10", note: "Shape-up with clippers and razor", popular: true },
      { name: "Haircut + beard", price: "$26", note: "The full refresh" },
      { name: "Hot-towel shave", price: "$25", note: "Straight razor, warm lather" },
      { name: "Line-up only", price: "$10", note: "Edges and neckline" },
    ],
  },
];

// Shown on the Services page under the title.
export const servicesNote = "Walk in any time we're open. Every haircut includes a neck shave and a hot towel.";
