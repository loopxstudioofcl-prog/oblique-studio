# OBLIQUE® — Creative Design & Digital Agency

A high-end agency website built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion and Lenis.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## What's included

- **Editorial Swiss-inspired design** — ink `#0d0d0c`, warm paper `#f2f0ea`, greys and a single vermilion accent `#ff4a1c`; Space Grotesk, Instrument Serif, Inter and JetBrains Mono.
- **Custom bespoke vector artwork** for the hero sculpture and all six portfolio case studies — no external image dependencies, sharp at every resolution.
- **Sections**: hero, studio/about with animated counters, interactive services, filterable portfolio with full case-study overlays, scroll-driven 4-step process, differentiators accordion, client testimonials carousel, contact and footer.
- **Interactions**: intro preloader (once per session), Lenis smooth scrolling, custom magnetic cursor, magnetic buttons, scroll reveals, masked headline reveals, parallax, image zoom, hover states and reduced-motion support.
- **Functional contact form**: client-side validation + `POST /api/contact` with server-side validation, persisted to `data/submissions.json` (gitignored), plus WhatsApp and `mailto:` links. Selecting a service pre-fills the form's project type.
- **SEO**: metadata, OpenGraph/Twitter tags, semantic landmarks, JSON-LD and custom icon.

## Customising

Edit `data/site.ts` for agency details, contact email, WhatsApp number, social links, services, projects, process, differentiators and testimonials. Set live social URLs and the WhatsApp number there before launching.

To deliver emails via a provider (Resend, Postmark, SMTP), replace the persistence step in `app/api/contact/route.ts`.
