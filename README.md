# Foundation Chiropractic and Wellness

Marketing website for **Foundation Chiropractic and Wellness** — a solo, one-on-one
chiropractic + rehab practice in Naperville, IL. Brand promise: **Slower, Smarter, Stronger.**

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**, deployed on **Vercel**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Environment variables

All optional — the site runs fine without them (contact form logs instead of emailing;
the review badge shows a safe "Read our reviews on Google"). Copy `.env.example` to
`.env.local` and fill in what you need:

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Enables contact-form email delivery via [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` | Inbox that receives submissions (default: the practice email). |
| `CONTACT_FROM_EMAIL` | Verified sender (default: Resend's test sender until a domain is verified). |
| `GOOGLE_PLACES_API_KEY` | Enables the **live** Google rating + review count (auto-updates every ~6h). |
| `NEXT_PUBLIC_USERWAY_ACCOUNT` | Shows the [UserWay](https://userway.org) accessibility widget (floating button on every page). |

## Tech & decisions

- **Server components by default**; client components only where interactivity is needed
  (header, carousel, contact form, scroll reveals).
- **framer-motion** for subtle, reduced-motion-aware animation.
- **next/image** via the `SmartImage` wrapper — renders optimized photos when a real
  `src` is set, and a polished placeholder until then.
- **Type & color tokens** live in `tailwind.config.ts` (palette derived from the FCW logo:
  slate-blue `navy`, kelly-green `copper`, cool `stone` neutrals); global styles in
  `src/app/globals.css`.
- Fonts: **Montserrat** (display/headings) + **Nunito** (body) via `next/font` (self-hosted, no layout shift).
- **Accessibility:** built to WCAG 2.1 AA (skip link, landmarks, labeled controls, visible focus,
  reduced-motion) — verified with axe (0 violations). See `/accessibility`.
- **Security headers** (HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy,
  Permissions-Policy) + a **report-only CSP** in `next.config.mjs`.

## Notable features

- **Contact:** click-to-**text** the practice (prefilled SMS) + an email form wired to Resend.
- **Live Google reviews:** the rating/count auto-update when `GOOGLE_PLACES_API_KEY` is set.
- **Vercel Analytics** (`@vercel/analytics`) — activates automatically on Vercel.
- **Accessibility widget** (UserWay) — floating options button site-wide when `NEXT_PUBLIC_USERWAY_ACCOUNT` is set; on top of the native WCAG 2.1 AA build.

## Project structure

```
src/
  app/                 # routes (App Router)
    page.tsx           # Home
    about/ services/ conditions/ success-stories/ contact/ new-patients/ faq/ blog/
    services/[slug]/   # individual service pages (static-generated)
    blog/[slug]/       # MDX blog posts (content/blog/*.mdx)
    privacy/ terms/ good-faith-estimate/ accessibility/
    api/contact/       # contact form handler (Resend when configured, else logs)
    sitemap.ts robots.ts not-found.tsx error.tsx layout.tsx globals.css
  components/
    ui/                # Button, Card, Section, Reveal, SmartImage, Spine, ReviewsBadge, ...
    layout/            # Header, Footer, MobileBookingBar, PageHero, CTASection, LegalPage
    home/              # Hero, ValueProp, BenefitCards, MeetDoctor, Testimonials, ...
    contact/ seo/
  lib/                 # site config, services, conditions, testimonials, reviews, nav, jsonld
public/
  images/              # real photos + fcw-logo*.png + og.png (see images/README.md)
  favicon.svg favicon.ico apple-touch-icon.png icon-192/512.png site.webmanifest
```

## Editing content (no code knowledge needed)

Almost everything lives in plain data files under `src/lib/`:

- **`site.ts`** — name, phone, email, address, hours, booking URL, socials, geo. **Single source of truth.**
- **`services.ts`** — the four services and their detail-page content (+ optional `image`).
- **`conditions.ts`** — conditions treated, grouped by category.
- **`testimonials.ts`** — written reviews + YouTube video IDs.
- **`reviews.ts`** — review badge config (or wire the live Google API via the env var above).

Change a value here and it updates everywhere, including the JSON-LD SEO schema.

## Before launch — checklist

**Needs the client / owner:**
- [ ] Set the production domain in `src/lib/site.ts` (`SITE.url`) + point DNS.
- [ ] Confirm the **insurance model** — the FAQ/New Patients copy says out-of-network/superbill,
      but the Good Faith Estimate says in-network; align once confirmed.
- [ ] Swap the remaining placeholder photos in `public/images/` for the dry-needling,
      rehabilitation, and myofascial-release service pages + blog cards.
- [ ] Replace the placeholder explainer video ID in `src/lib/site.ts` (`media.explainerVideoId`).
- [ ] Verify the 12 testimonial YouTube IDs in `src/lib/testimonials.ts` map to the right patients
      (and enable captions on them).
- [ ] Confirm/replace the "new patient offer" banner in `src/app/new-patients/page.tsx`.
- [ ] Real Google review numbers (`src/lib/reviews.ts`) or set `GOOGLE_PLACES_API_KEY` for live data.
- [ ] Attorney review of the legal pages.

**Dev can do without the client:**
- [ ] Create a Resend key → set `RESEND_API_KEY` (+ `CONTACT_FROM_EMAIL` once a domain is verified).
- [ ] Create a Google Places key → set `GOOGLE_PLACES_API_KEY` (reads public data).
- [ ] **Create a free UserWay account (userway.org) → set `NEXT_PUBLIC_USERWAY_ACCOUNT`** to show the accessibility widget (the floating button). The widget won't appear until this is set.

## SEO

- Per-page `metadata` (title/description/canonical) + Open Graph & Twitter cards (`og.png`).
- **JSON-LD**: `MedicalBusiness`/`Chiropractic`/`LocalBusiness` (address, hours, phone, geo),
  plus breadcrumb, FAQ, per-service (`MedicalProcedure`), and blog-post schema.
- `sitemap.xml` and `robots.txt` generated automatically.

## Deploy (Vercel)

1. Push to a Git repo.
2. Import the repo in Vercel — framework auto-detected as Next.js.
3. Add env vars under Project → Settings → Environment Variables (see `.env.example`).
4. Deploy, then point the custom domain.
