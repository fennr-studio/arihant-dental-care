# Arihant Dental Care

Marketing site for Arihant Dental Care, Kothrud, Pune.

The layout and imagery are a Next.js reconstruction of the "Dentora" Framer
template (`dentoraclinic.framer.website`); the copy has been rewritten for
Arihant. Imagery is still hot-linked from the template's CDN — see
"Missing assets" below.

## Before launch

Three things in this repo are placeholder or unverified and must be settled
with the clinic before this goes live:

1. **Contact details** (`src/lib/site.ts`) — address, phone and hours come
   from directory aggregators (Google Maps, Eka Care), not from the clinic.
2. **Team roster** (`src/lib/content/people.ts`) — the template's invented
   clinicians have been removed. Needs real names, roles and photographs.
3. **Testimonials** (`src/lib/content/people.ts`) and **clinic stats**
   (`src/components/sections/StatsRow.tsx`) — template copy, not real
   patient feedback or measured figures.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

Deploys as-is to any Node host or to Vercel with no configuration. Set
`NEXT_PUBLIC_SITE_URL`-style values in `src/lib/site.ts` before going live —
`site.url` feeds canonical URLs, Open Graph tags and the sitemap.

---

## Stack

- **Next.js 15**, App Router, React 19
- **TypeScript**, strict
- **Tailwind CSS v4** (CSS-first config — no `tailwind.config.js`)
- No animation library. Motion is CSS plus one shared `IntersectionObserver`,
  which keeps shared first-load JS at ~99 kB.

Server Components are the default. Client boundaries exist only where
interaction requires them: the header, the carousels, the reason tabs, the FAQ
accordion, the pinned process sequence, and the booking form.

---

## Structure

```
src/
  app/
    layout.tsx            font loading, metadata defaults, header/footer shell
    page.tsx              home
    about|services|team|contact/page.tsx
    insights/page.tsx     index
    insights/[slug]/      four SSG articles
    globals.css           the design token system
    sitemap.ts, robots.ts, not-found.tsx
  components/
    layout/               SiteHeader, SiteFooter
    sections/             one file per composed section
    cards/                DoctorCard
    ui/                   PillButton, Eyebrow, IconButton, Rail, ScrollReveal
    icons/                inline SVG set
  lib/
    site.ts               nav, contact details, asset URLs
    content/              services, people, insights
```

Content is separated from presentation throughout, so swapping in a CMS means
replacing the modules under `lib/content/` and nothing else.

---

## Design system

All tokens live in `globals.css`. Two things about that file are load-bearing:

**Cascade layers.** Base and component styles are declared inside Tailwind's
`@layer base` and `@layer components`. Unlayered CSS outranks every utility in
Tailwind v4, so a plain `h2 { margin: 0 }` would silently defeat `mt-7` across
the whole site. Keep new global rules inside a layer.

**Fluid type.** The scale is anchored to a 1440px reference viewport, derived by
measuring the screenshots and normalising for their capture scale. Values are
`clamp()`ed so the composition holds from 390px to ultrawide rather than
snapping at breakpoints.

| Token | @1440 | Used for |
| --- | --- | --- |
| `--fs-display` | 50px | Hero and page H1 |
| `--fs-h2` | 42px | Section headings |
| `--fs-h2-sm` | 35px | Statement and booking headings |
| `--fs-lead` | 18px | Lead paragraphs |
| `--fs-body` | 16px | Body |
| `--fs-label` | 14px | Eyebrows, nav, buttons |

Page gutter is `clamp(1rem, 1.7vw, 2.75rem)` — 24px at 1440, ≈42px at 2560,
matching the reference's measured inset at both.

`.hard-wrap` honours the design's authored line breaks from 810px up and lets
text reflow naturally below that. Several headings in the reference are
composed around specific break points, so those breaks are content, not
accident. Note that `.hard-wrap` elements must not also carry a `max-w-[Nch]`
cap — the two fight and produce double wrapping.

---

## Behaviour worth knowing

- **Header wordmark** is white over dark full-bleed sections and near-black over
  the white page body. Dark sections opt in with `data-nav-dark`; an observer
  watches the top 8% band of the viewport. The homepage seeds the dark state on
  the server so there's no colour flash before hydration.
- **Rails** (treatments) use native overflow scrolling — touch, trackpad and
  keyboard work for free — with pointer-drag and edge arrows layered on for
  desktop mice. A drag that moves more than 6px swallows the click that ends it.
- **Process sequence** pins for three viewports of scroll and advances a step per
  viewport. Scroll position is the only input, so it behaves identically with
  reduced motion enabled.
- **Team marquee** duplicates the set and each half carries its own trailing gap,
  so the `-50%` translate loops seamlessly. It pauses on hover and focus, and the
  duplicate set is `aria-hidden`.
- **Reveals** are hidden by CSS only when the `js` class is present, set by a
  blocking script in `<head>`. A no-JS render shows everything, and a 1.2s
  failsafe reveals anything above the fold if the observer never fires.

## Accessibility

Semantic landmarks and heading order throughout; skip link; visible focus rings
(inverted over dark sections); labelled controls and live regions on the
carousels, tabs and form; `hidden` panels rather than zero-height ones so
screen readers skip collapsed FAQ content; Escape and scroll-lock on the mobile
menu. `prefers-reduced-motion` disables reveals, the marquee and the page-load
sequence.

## Verified

Production build clean. ESLint and `tsc --noEmit` clean. No console or
hydration errors. Every route checked at 390 / 810 / 1440 / 1920 with no
horizontal overflow, via a Playwright pass that scrolls each page so
observer-driven reveals actually fire.

---

## Substitutions and inferred content

The reference is a live Framer site, so some of it isn't reachable from the
served markup. Everything below is a deliberate, documented choice rather than
a guess left unmarked.

**Typeface — substitution.** Framer inlines its `@font-face` block, so the
original family name isn't recoverable from the HTML. The site uses **Satoshi**
(Fontshare), which matches the reference's single-storey *g*, tall x-height,
geometric caps and slightly softened terminals closely. It is loaded from
Fontshare's CDN in `layout.tsx`. To self-host, download the woff2 files into
`public/fonts/`, swap the `<link>` for `next/font/local`, and point
`--font-sans` at it — nothing else changes.

**Team portraits — missing assets.** Names and roles are exact, taken from the
reference. The six portraits live in a CMS collection whose image URLs are not
present in the public markup. Each doctor is currently paired with the closest
clinical photograph from the same design's asset library. Drop the real URLs
into `src/lib/content/people.ts` when you have them.

**Article cover images — missing assets.** Same situation. Alt text is the
original; images are matched from the site's own library.

**Copy behind interactions — inferred.** These sit inside lazily-rendered
components and are absent from the served HTML. Each is written in the clinic's
established voice and flagged in the source:

- The eight FAQ answers (questions are exact).
- Testimonials 2 and 3 (the first is exact).
- Process steps 2 and 3 (step 1 is exact).
- Three of the four "Why Choose Us" tab labels, inferred from their imagery
  (the first, "Experienced Dentists", is exact).

Everything else — headings, body copy, navigation, service descriptions,
article text, footer, form options, metadata — is transcribed from the
reference.

**Imagery.** Photography is served from the original design's CDN via
`next/image` (`remotePatterns` in `next.config.ts`) so the real assets render.
For a self-contained deploy, download them into `public/images/` and replace the
URLs in `lib/site.ts` and `lib/content/`.

**Booking form.** There is no backend, and the form does not pretend otherwise.
Set `NEXT_PUBLIC_BOOKING_ENDPOINT` to a URL accepting a JSON POST of
`{ name, email, day, time }` and the form will use it. Until then it validates
input and then tells the visitor to call the clinic.
