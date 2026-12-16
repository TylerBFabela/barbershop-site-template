# Barbershop site template

A website template for small barbershops: fast, private, cheap to host, and easy to customize for each shop.
Built with [Astro](https://astro.build) as a static site and hosted on Cloudflare.

**Status:** template v1. Seven pages (home, services, gallery, about, location, privacy, 404) for a made-up demo shop,
with labeled placeholders where the photos go.

## Run it locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # builds the site into dist/
    npm run preview    # runs the built site the way Cloudflare will, http://localhost:8787

## Where things are
| To change | Edit |
|---|---|
| Name, phone, address, hours, about text | `src/content/shop.ts` |
| Notice bar above the header (holiday hours, news) | `notice` in `src/content/shop.ts` |
| Services and prices | `src/content/services.ts` |
| Gallery photos | `src/content/gallery.ts` |
| Barbers | `src/content/team.ts` |
| Top menu | `src/content/menu.ts` |
| Colors, fonts and sizes | `src/styles/theme.css` |
| Building blocks (header, banner, price list…) | `src/components/` |
| Pages | `src/pages/` (one file per page: `services.astro` becomes `/services/`) |
| Security headers | `public/_headers` |

## Plan
- Real photos in place of the placeholders, with location data removed
- A map that loads only when tapped
- More banner layouts to choose from
- Checks before every commit: leftover placeholders, location data in photos, readable colors
- Search engine details: business info, sitemap, link-preview image
- A customization guide for making a shop's own version

## License
Code: MIT (see LICENSE). The demo shop and its details are fictional.
