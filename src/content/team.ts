import type { Barber } from "../types";

// The barbers shown on the About page and the home page. First names are enough; only list people who agree to appear.
// days, since and languages are optional. Leave out anything that isn't true every week.
export const team: Barber[] = [
  { name: "Marcus", specialty: "Fades and line-ups", days: "Monday to Friday", since: "2011" },
  { name: "Elena", specialty: "Scissor cuts and kids' cuts", days: "Tuesday to Saturday", languages: "English and Spanish" },
  { name: "Joe", specialty: "Hot-towel shaves and beards", days: "Wednesday to Sunday", since: "1998" },
];
