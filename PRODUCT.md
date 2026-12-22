# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 4 (static output on Vercel), Tailwind 3 and React islands already in the repo. The v3 brief asks for idiomatic Astro components with scoped CSS, small vanilla TS scripts, Lenis, GSAP + ScrollTrigger (or plain scroll math) in one motion module, Astro View Transitions (`<ClientRouter />`), content collections for case studies, `simple-icons`, and self-hosted fonts. Whether Tailwind and React stay is an open decision for the plan.

## Users

Primary: recruiters and hiring managers who scan quickly to decide whether Juan fits a frontend-first full stack role (remote or Bogotá). Their job is to find evidence, judge craft and reach him with little friction. Secondary audiences are not confirmed.

## Product Purpose

Personal portfolio of Juan Diego Estupiñán, a frontend-first full stack engineer in Bogotá, Colombia, with 6+ years in production web apps. It shows 10 real projects as case studies and a clear way to get in touch. Success is a recruiter reaching "Let's talk" or the CV after seeing proof of the work.

## Positioning

The site itself is the evidence: one very animated, interactive portfolio that still reads as built smart and maintainable. It has one big authored motion moment (the hero tunnel), and everything else is calm, fast and accessible.

## Operating Context

Visitors arrive from CV links, LinkedIn and recruiter outreach, often on a phone, in a quick scan. Deployed at https://juan-estupinan.vercel.app. Content lives in `src/data/profile.ts`, which is the single source of truth, and `PORTFOLIO_UPDATE.md`.

## Capabilities and Constraints

- Home sections: preloader, hero tunnel, about, experience, stack, work rail, working with me (FAQ), contact, footer, floating dock, ES | EN pill.
- 10 case studies from one template: Dashboard, Brazil, Sdk, Bio, Truf, TrufAdmin, Winis, Ebloqs, Gws, AI.
- Copy in `design-reference/*.html` is final unless it is in `[BRACKETS]`. Those placeholders stay visible and are never replaced with invented text.
- Never invent copy, metrics or claims. Ask Juan first.
- Light and dark themes are both kept, which differs from the dark-only v3 mockups. The light variant is not designed yet.
- ES | EN: Juan wants the Spanish translation drafted for his review before it is published.
- Targets: Lighthouse ≥ 90 in all four categories, AVIF/WebP via `astro:assets`, no layout shift.
- Open: whether Tailwind and React stay, and the exact light-theme palette.

## Brand Commitments

Name "Juan Diego Estupiñán"; identity line "Frontend-first full stack engineer". Amber accent `#FFAB00` and the v3 palette, Space Grotesk, Poppins and Instrument Serif are set by the brief (see BRIEF.md). Available-for-work status uses green `#39CB36`.

## Evidence on Hand

Real project screenshots in `assets/*.webp` (8 files: ai-social-replies, biomedical-endowment, dashboard-3, ebloqs, gws-erp, truf-admin, truf, winis). Brazil and SDK use diagrams, not screenshots. Reference pages are in `design-reference/`. Only Dashboard 3.0 has real results (Lighthouse 32→84 desktop, 33→88 mobile). Other results stay as `[RESULT]` placeholders. No portrait or testimonials have been confirmed for the redesign.

## Product Principles

1. Evidence over decoration: every effect should help a recruiter understand the work faster.
2. One authored moment (the hero). Everything else is under 300ms, calm and native-feeling.
3. Never hijack scroll. The site is complete and fully usable without motion.
4. Maintainable by construction: tokens first, one case study template, one motion module.
5. No invented claims: placeholders stay visible until Juan fills them.

## Accessibility & Inclusion

Visible amber focus ring, real buttons and links, text contrast ≥ 4.5:1 (3:1 at 24px+), `aria-label` on icon-only controls, and `prefers-reduced-motion` support (no preloader, no tunnel movement, no smooth scroll, hero phrase stacked).
