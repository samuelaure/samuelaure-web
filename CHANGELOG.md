# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Blog** en `/blog` con artículos en Markdown (`content/blog/`), paginación, series, tiempo de lectura y borradores (`draft: true`).
- Componentes para artículos de investigación: cita destacada (`:::cita`), caja «Dato propio (n = X)» (`:::dato`), tablas y fuentes numeradas (notas al pie).
- SEO del blog: prerender estático (SSG) por artículo, Open Graph y Twitter cards, imagen OG generada con el título, canonical, JSON-LD `Article`, `sitemap.xml`, `robots.txt` y RSS en `/blog/rss.xml`.
- Llamada a la acción configurable al final de cada artículo y enlace «Blog» en el menú.
- Tests con Vitest (`npm run test`).

## [0.1.0] - 2026-03-09

### Added
- **Freedom Engineering Brand**: Established the "Ingeniería de Libertad" narrative for Samuel Aure.
- **Dual-Theme Engine**: Implemented a "Life" (Day) and "Tech" (Night) theme system using CSS Variables.
- **Booking Infrastructure**: Integrated Google Calendar Appointment Schedule via a global modal and a dedicated `/hablemos` route.
- **Plan Maestro Funnel**: Created a high-conversion landing page structure focused on the Plan Maestro private group.
- **Partner Stack**: Defined the 4 core dimensions (Mindset, Tech, Growth, Capital) as a unified partnership proposal.
- **Premium UI/UX**: Added reveal animations, responsive typography (clamp), and refined spacing for an elite personal brand feel.
- **Scaffolding**: Complete Vite + React + TypeScript + Vanilla CSS architecture setup.
- **Identity Assets**: Added a custom minimal favicon.
