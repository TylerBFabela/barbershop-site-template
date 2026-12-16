// Astro settings. "site" is the address the finished site will live at; each shop's copy changes it.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.com",

  // Keep every script and stylesheet in its own file instead of pasting it into the page.
  // The security rules in public/_headers only allow scripts and styles that come from files on this site.
  build: {
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
