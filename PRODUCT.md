# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and recruiters who screen Jasper Timmer for a permanent Solution Architect or Tech Lead role. They need to judge fit, seniority and evidence, then decide whether to make contact.

## Product Purpose

Personal portfolio at [jaspertimmer.nl](https://jaspertimmer.nl). It presents Jasper's experience, projects, skills and education so that a hiring manager or recruiter can assess them.

Success: the visitor sends an email.

## Positioning

An architect who still builds. Jasper designs, codes, deploys and operates systems, and tests architecture opinions in a home lab before they reach client work.

## Operating Context

- Single page with hash navigation: About, Skills, Projects, Experience, Timeline, Education, Activities, Contact.
- Page content is in English. Jasper is based in Zwolle, Netherlands.
- Contact routes: email, LinkedIn, GitHub, GitLab, Bitbucket.
- Rybbit analytics (self-hosted) runs on every page.

## Capabilities and Constraints

- Next.js static export on GitHub Pages. No server runtime, API routes or runtime environment variables, so no form backend.
- Typed content lives in `lib/data.ts`; there is no CMS.
- The contact address must never appear as plaintext in the exported HTML. It is decoded in the browser.
- Preserve the skill level system: Expert, Advanced, Intermediate and In use, each with its definition, and the three groups Build it, Run it and Concepts.
- Preserve the career timeline archive. It is hosted externally on TimelineJS and loads only when the visitor asks for it.
- The existing copy, its tone and the portrait photo were not marked as required. Confirm factual copy changes with Jasper.

## Brand Commitments

- Name: Jasper Timmer MSc.
- Role: Solution Architect & Tech Lead.

## Evidence on Hand

- Employment history, three detailed projects (Belastingdienst, DICTU, Schiphol Airport), skills with years and levels, education and certifications: `lib/data.ts`.
- Portrait: `public/img/jasper.webp`.
- Career timeline: external TimelineJS embed, linked from `components/TimelineArchive.tsx`.
- Not in the repository: testimonials, case studies with measured results, client logos, project screenshots and a downloadable CV. Do not fabricate them.

## Product Principles

1. Help a hiring manager or recruiter judge fit quickly; keep depth available for those who want it.
2. Back the "architect who still builds" claim with concrete work, not adjectives.
3. Keep email contact easy to find and use.
4. State skill levels honestly, including limits.

## Accessibility & Inclusion

Target: WCAG 2.2 level AA. Respect `prefers-reduced-motion`. Current conformance has not been audited.
