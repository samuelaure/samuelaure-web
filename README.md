# samuelaure.com

Personal website and booking funnel of **Samuel Aure** — live at
**[www.samuelaure.com](https://www.samuelaure.com)**.

A small, fast single-page app (React + TypeScript + Vite) with a light/dark theme, a narrative
landing page and a booking flow on top of Google Calendar appointment schedules. The site content is
in Spanish; the code and docs are in English.

| Light | Dark |
| --- | --- |
| ![Home page, light theme](docs/screenshots/home-light.png) | ![Home page, dark theme](docs/screenshots/home-dark.png) |

## Stack

- **React 18** + **TypeScript** (strict) built with **Vite 5**
- **React Router 6** for client-side routing
- Plain CSS with custom properties for theming — no UI framework, ~60 kB of JS gzipped
- **Lucide** icons
- **Google Calendar Appointment Schedule** embedded for bookings
- Deployed as static files behind Apache (`public/.htaccess` rewrites every route to the SPA)

## How it is organized

```
src/
  App.tsx                  layout, header, theme toggle, routes
  pages/HomePage.tsx       landing page (sections driven by constants/content.ts)
  pages/ConectarPage.tsx   /conectar — dedicated booking page
  components/BookingModal  global booking modal (Google Calendar iframe)
  context/ + hooks/        BookingContext / useBooking: open the modal from any CTA
  constants/content.ts     all copy and links in one typed object
  styles/index.css         design tokens (colors, type scale) for both themes
public/                    favicon, Open Graph image, .htaccess
```

Design decisions:

- **Content separated from components.** Every string and link lives in `constants/content.ts`,
  so copy changes never touch layout code.
- **One booking entry point.** Any call to action opens the same modal through `useBooking()`; the
  `/conectar` route renders the same scheduler for links shared outside the site.
- **Theme via a single attribute.** The toggle sets `data-theme` on `<html>` and CSS variables do
  the rest, so there is no runtime style computation.

## Running it locally

Requires Node 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run verify    # lint (zero warnings) + type-check + production build
npm run preview   # serve the production build
```

## Roadmap

- Markdown blog at `/blog` with static pre-rendering, RSS, sitemap and generated Open Graph images
  (in review).

## License

© Samuel Aure. All rights reserved. The source is public for reference; the content, brand and
images may not be reused.
