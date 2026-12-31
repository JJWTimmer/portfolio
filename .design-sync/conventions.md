## Wrapping and setup

No provider or root wrapper is required — every component is self-contained Tailwind + inline React, no context/theme dependency. **But every component assumes a dark page background** (the real site is `bg-slate-900`). Components that render white or light-gray text/icons (`SectionHeading`, `SocialLinks`, `BitbucketIcon`, `NavHeader`) are invisible or illegible on a plain white canvas — always compose them inside a container with a dark background (`#0f172a`/`bg-slate-900` or darker) so text and icon color actually shows.

`NavHeader` uses `position: fixed`, so give it a positioned or sized wrapper (`position: relative` with explicit height) when composing outside its natural full-page context, or it renders detached from any visual anchor.

`Hero`, `StackIndex`, `ExperienceBand`, `NavHeader`, `Footer` and `TimelineArchive` render the portfolio owner's own content, not props. To show other content, compose from `JobEntry`, `ProjectCard`, `SkillTile`, `Card`, `SectionLabel` and `TerminalFrame`. `Hero` also loads `/img/jasper.webp`, which only the site serves, so its portrait is broken elsewhere.

Email props (`emailEncoded`, `encoded`) take base64, e.g. `btoa('hello@example.com')`. A plain address throws.

## The styling idiom

Tailwind CSS utility classes, dark slate palette. **Only the classes already in `components/bundle.css` exist**: Tailwind does not run here, so any other utility (`w-12`, `bg-blue-500`) silently does nothing. Check the file before using a class, and use inline styles for anything it lacks. Real class families this design system actually uses:

| Purpose | Classes |
|---|---|
| Card / surface background | `bg-slate-700`, `bg-slate-600` (hover/nested), `bg-slate-900` / `bg-slate-950` (page/header/footer) |
| Text | `text-white` (headings), `text-slate-100`/`text-slate-300` (body), `text-slate-400` (secondary/meta on slate-900/950), `text-slate-300` (secondary/meta on slate-700 cards; slate-400 fails WCAG AA there) |
| Accent | Three semantic layers, never a single accent: `amber-400` (`tech`), `sky-400` (`platform`), `emerald-400` (`skill`). Each ships as `bg-`/`text-`/`border-` — `LAYERS` in the source maps layer → class trio, and `LevelSegments`/`SkillTile`/`StackIndex` take the `bg-` class as a prop. |
| Shape | `rounded-lg` (cards), `rounded` (badges), `rounded-full` (window dots) |
| Elevation | `shadow` (cards), `shadow-md` (fixed header). Borders carry most separation: `border-slate-800` on dark surfaces, `border-slate-900` for row rules. |
| Weight | `font-bold` (headings), `font-semibold`/`font-medium` (labels) |

No CSS-in-JS. Prefer the class names above; where no class exists, use the custom properties from `tokens.css` in inline styles, e.g. `var(--slate-900)`, `var(--amber-400)`, `var(--spacing-6)`, `var(--rounded-lg)`. `Card`'s `className` prop is the padding-variant lever (`p-4` for compact list cards, `p-6` for content cards) — the base `bg-slate-700 rounded-lg shadow` is fixed in the component.

## Where the truth lives

- `components/bundle.css` — every class that exists, plus the component styles.
- `components/index.d.ts` — the props of every component (`<Name>Props`).
- `components/<Name>/README.md` — usage and examples per component.
- `tokens.css` and `fonts/` — Geist Sans (`--font-geist-sans`, the body font) and Geist Mono (`--font-geist-mono`, applied with the `font-mono-geist` class).

## One idiomatic build snippet

```tsx
import { NavHeader, SectionHeading, JobEntry, Badge } from 'portfolio-jasper'

function Page() {
  return (
    <div style={{ background: '#0f172a', minHeight: '100vh' }}>
      <div style={{ position: 'relative', height: 80 }}>
        <NavHeader />
      </div>
      <main style={{ padding: 24 }}>
        <SectionHeading>Work Experience</SectionHeading>
        <JobEntry
          role="Senior Software Engineer"
          company="Acme Corp"
          period="2022 – Present"
          location="Remote"
          bullets={['Led the platform migration.', 'Mentored two engineers.']}
        />
      </main>
    </div>
  )
}
```
