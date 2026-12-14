# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally on the home page (confirmed 2026-12-07):

- **Business clients.** Owners and managers of small and mid-size businesses in Ecuador and Spain/EU (vet clinics, practices, garages, real estate, distributors, firms of 5–50 people) and consultancies with Angular teams. They arrive with a manual process that costs them time (unanswered WhatsApp messages, data copied between spreadsheets, an old Angular app) and want to know what can be fixed, how long it takes and what it costs.
- **Recruiters and hiring engineers.** Companies looking for a senior full-stack engineer (Angular, NestJS, Python) for remote work. They want stack, experience, availability and the CV quickly.

## Product Purpose

The personal site of Byron Armijos (enbyronment.dev): it sells three fixed-scope services and presents him as a hireable senior engineer. Success is a diagnosis call or WhatsApp message from a business, or an interview request / CV download from a recruiter.

## Positioning

More than ten years building software in regulated sectors where errors have consequences (aviation at Vueling, banking at BCI, oncology at Pegasi, insurance at Mutua Madrileña), now applied to small-business automation with AI that cites its sources and says "I don't know" instead of inventing. The person on the first call is the person writing the code.

## Operating Context

- Visitors reach the site from LinkedIn, WhatsApp shares and direct links, often on a phone.
- Contact is direct: WhatsApp (with a pre-written message), email and LinkedIn links. There is no form and nothing is stored on the site. A Cal.com link is planned (`SITE.calUrl`, still empty).
- Bilingual: Spanish (default) and English, toggled in the header.

## Capabilities and Constraints

- Angular 19 standalone components with SSR prerendering (4 static routes), deployed to GitHub Pages with a CNAME. Light theme only (the cover photo has a white ground; dark mode was removed 2026-12-08).
- One page since 2026-12-08: Inicio with anchored sections (servicios, proyectos, sobre-mi, contacto) plus /casos/:id detail pages. Old routes (/servicios, /casos, /perfil, /contacto, /notas) redirect to the home page.
- Content lives in `src/app/core/services/content.service.ts` and UI strings in `src/app/core/i18n.ts`; contact data in `src/app/core/site.config.ts`.
- Fonts must be downloaded from Google Fonts and served locally from the project (user requirement, 2026-12-07), not loaded from the Google CDN.
- Prices are not shown on the site (user decision, 2026-12-08); they stay in the content service for reference and are given in writing before work starts. The blog/notes, the interactive quote and the testimonials section were removed the same day.

## Brand Commitments

- Name: Byron Armijos. Domain: enbyronment.dev.
- Voice: plain, warm, direct, first person, short sentences, no buzzwords or hype; states what is not included; prefers concrete facts. The site stays sober and short: nothing a visitor has to decode.
- Photos of Byron are the main imagery: the cover `public/byron-portada.jpg` (full body on a stool with orange and black doodles, supplied by the owner) leads the home page. Its orange (#fc6500) is the site's one accent.
- Location is not stated on the site (removed deliberately in commit dccdbb9); say "remote, European hours" instead.

## Evidence on Hand

- Case studies with written problem → solution → result → architecture: DataLog Intelligence (own project, 2026), VY Vortex (Vueling, 30% fewer manual interactions), Pegasi (first software of its kind in Chile, WCAG 2.1 AA).
- Former employers/clients by name: Vueling, Banco BCI, Pegasi, Mutua Madrileña.
- CV PDFs in `public/`.
- **Absent, must not be fabricated:** testimonials (marked PENDIENTE), project screenshots, client logos, performance or Lighthouse claims.

## Product Principles

1. Both audiences find their path from the first screen; neither has to read the other's pitch.
2. Every claim is backed by a case, a named employer or a written price; nothing is invented.
3. Timeline, scope and exclusions are visible on the page; the price is given in writing before any work starts.
4. The person is the product: Byron himself, not a stock metaphor, carries the identity.
5. Fast and readable on a phone, in both languages.

## Accessibility & Inclusion

No product-specific standard was set. Pegasi's WCAG 2.1 AA work is part of his record, so the site should not fall below it: sufficient contrast in both themes, visible focus, reduced-motion support.
