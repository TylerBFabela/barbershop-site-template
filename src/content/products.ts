import type { Service } from "../types";

// Products the shop sells at the front counter, shown on the Services page.
// Same shape as a service: a name, a price and a short note on what it's for.
// Leave the list empty ([]) and the Products section disappears.
export const products: Service[] = [
  { name: "Water-based pomade", price: "$16", note: "Medium hold, natural shine, washes out easily" },
  { name: "Matte clay", price: "$18", note: "Strong hold with no shine, good for textured cuts" },
  { name: "Styling gel", price: "$10", note: "Firm hold for slick-backs and sharp parts" },
  { name: "Beard oil", price: "$14", note: "Softens the beard and the skin under it" },
];
