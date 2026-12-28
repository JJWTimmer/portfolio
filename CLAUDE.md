# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # development server
npm run build            # static export to out/
npm run lint             # ESLint (flat config; `next lint` was removed in Next 16)
npm start                # serve out/ (must build first)
npm run build:components # tsdown → dist/, consumed by design-sync only
```

No test suite exists.

## Architecture

Next.js 16 App Router, configured as a **static export** (`output: 'export'` in next.config.mjs). No server runtime — no API routes, no Server Components with data fetching, no ISR. Output goes to `out/`.

Single route. `app/page.tsx` is a Server Component that composes the page from `components/`; only leaves are client components (`NavHeader`, `ObfuscatedEmail`, `SocialLinks`, `Ticker`, `TimelineArchive`). Hash-based section navigation (`#about`, `#skills`, …) with a fixed header.

All content lives in `lib/data.ts` as typed arrays — skills, employers, projects, education, certifications. No CMS, no data fetching, no runtime env vars.

## Key Files

| File | Purpose |
|------|---------|
| `lib/data.ts` | All page content + the `LAYERS`/`LEVELS` design vocabulary |
| `app/page.tsx` | Page composition (Server Component) |
| `components/` | One component per file, re-exported from `components/index.ts` |
| `app/layout.tsx` | Metadata, OG tags, Geist font loading |
| `app/globals.css` | Tailwind directives, `scroll-margin-top`, blueprint grid, ticker keyframes |

## Styling

Tailwind CSS, dark slate theme (slate-900/950). Skills carry a semantic `layer` (`tech` / `platform` / `skill`) that maps to an accent trio via `LAYERS` in `lib/data.ts` — amber, sky, emerald respectively. Don't hardcode accent classes; read them from `LAYERS`.

`scroll-margin-top: 80px` on `section[id]` handles the fixed-nav offset — don't use JS for anchor scroll offsets.

## Email obfuscation

The contact address ships base64-encoded (`EMAIL_ENCODED` in `lib/data.ts`) and is decoded client-side by `lib/useDecodedEmail.ts`. **Never render it during SSR** — `app/page.tsx` prerenders at build time, so decoding there would bake the plaintext into `out/index.html` and defeat the point. `useSyncExternalStore` is used rather than `useEffect`+`setState` because Next 16's React Compiler lint rules flag the latter.

Verify after touching it: `grep -r "mail@" out/` must return nothing.

## Design system sync

`components/index.ts` → tsdown → `dist/` → design-sync → a Design System artifact on claude.ai (link in `.design-sync/artifact.json`). The barrel and the `main`/`types` fields in package.json exist **only** for this; nothing in the app imports them.

`.ds-sync/` is gitignored vendored tooling carrying a **local patch** without which every preview renders blank. If it's ever refreshed from upstream, reapply from `docs/design-sync/`. See `.design-sync/NOTES.md` for the full gotcha list.

## Constraints from Static Export

- Cannot add API routes
- `next/image` works but is unoptimized (`images.unoptimized`)
- No environment variables at runtime (build-time only)
- `next start` won't work — use `npm start` (serves `out/` via `npx serve`)

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
