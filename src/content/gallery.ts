import type { PhotoGroup } from "../types";

// The Gallery page, in groups by style. Each entry is a placeholder until a real photo replaces it.
// Get written permission from anyone recognizable in a photo (a parent's for children),
// and remove location data before adding it. The home page shows the first four photos.
export const galleryGroups: PhotoGroup[] = [
  {
    title: "Fades & tapers",
    photos: [
      { description: "Skin fade, side view", shape: "square", caption: "Skin fade", barber: "Marcus" },
      { description: "Classic taper, back of the head", shape: "square", caption: "Classic taper", barber: "Joe" },
      { description: "Buzz cut with a low fade", shape: "square", caption: "Buzz cut", barber: "Marcus" },
    ],
  },
  {
    title: "Scissor cuts",
    photos: [
      { description: "Textured crop, front view", shape: "square", caption: "Textured crop", barber: "Elena" },
      { description: "Side part cut with scissors", shape: "square", caption: "Side part", barber: "Elena" },
    ],
  },
  {
    title: "Kids",
    photos: [
      { description: "Kids' cut, face not shown", shape: "square", caption: "Kids' cut", barber: "Elena" },
    ],
  },
  {
    title: "Beards & shaves",
    photos: [
      { description: "Beard trim and line-up", shape: "square", caption: "Beard trim", barber: "Joe" },
      { description: "Hot-towel shave in progress", shape: "square", caption: "Hot-towel shave", barber: "Joe" },
    ],
  },
];
