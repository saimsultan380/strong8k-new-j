# Strong 8K IPTV — Next.js Website

Editorial, content-first marketing & subscription application for **Strong 8K IPTV**, built strictly from `content.md` and `prompt.md`.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling & Tokens:** Tailwind CSS v4 + CSS Custom Properties (`/styles/tokens.css`, `/lib/tokens.ts`)
- **Typography:** Self-hosted `Bricolage Grotesque` (Display, 500/600) + `Geist` (Body/UI, 400/500) + `Geist Mono` (Section indexes, 400/500) via `next/font/google`
- **Motion:** GSAP + `ScrollTrigger` for entrance & pinned TV scroll moment; `Lenis` for smooth scrolling; `Framer Motion` exclusively for micro UI states (mobile nav drawer, FAQ accordion, theme toggle)
- **Icons:** `@phosphor-icons/react` (strict regular stroke weight)

## Setup & Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Run TypeScript & production build verification:**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

4. **Configure canonical production domain (optional):**
   Create `.env.local` and set your live domain for OpenGraph, canonical URLs, and `sitemap.xml`:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-strong8k-domain.com
   ```

## Project Architecture

```text
├── app/
│   ├── apple-icon.png       # 180x180 warm-dark iOS home screen badge
│   ├── globals.css          # Tailwind v4 entry + editorial typographic helpers
│   ├── icon.png             # 64x64 transparent favicon
│   ├── layout.tsx           # SEO metadata, OpenGraph, FAQ JSON-LD, ThemeScript
│   ├── page.tsx             # Story-ordered 14-section composition
│   ├── robots.ts            # /robots.txt generator
│   └── sitemap.ts           # /sitemap.xml generator
├── components/              # Reusable UI primitives (Navbar, Button, PlanCard, Accordion, etc.)
├── sections/                # 14 bespoke editorial page sections
├── lib/
│   ├── content.ts           # 100% verbatim copy & placeholder link registry
│   ├── fonts.ts             # Self-hosted next/font setup
│   ├── motion.ts            # GSAP & Framer Motion timing tokens + reduced-motion helper
│   ├── smooth-scroll.tsx    # Lenis + GSAP ScrollTrigger bridge
│   ├── theme.tsx            # Pre-paint ThemeScript + ThemeProvider + useTheme
│   └── tokens.ts            # Typed brand colors, layout constants & asset paths
├── public/
│   ├── favicon.ico          # Multi-resolution 16/32/48 favicon
│   └── brand/               # Trimmed transparent WebP/PNG/SVG logos, 8K motif & 1200x630 OG card
└── styles/
    └── tokens.css           # Light & Dark CSS variables, type scale, 8px spacing, radii & motion
```

## Replacing Placeholders Before Launch

All action links without URLs in `content.md` are centralized in `PLACEHOLDER_LINKS` inside [`lib/content.ts`](./lib/content.ts), and visual/footer placeholders are explicitly tagged with `[PLACEHOLDER]` in:
- `lib/content.ts` (`PLACEHOLDER_LINKS`: plan checkouts, free trial request, WhatsApp, contact, reseller inquiry, installation guide)
- `sections/HeroSection.tsx` (3:2 central player/panel screenshot slot)
- `sections/EntertainmentSection.tsx` (16:9 category screen slots `01`–`08`)
- `sections/CompatibleDevicesSection.tsx` (TV, laptop, tablet, phone hardware screen slots)
- `sections/ResellerPanelSection.tsx` (3:2 reseller panel screenshot slot)
- `components/Footer.tsx` (Support email, WhatsApp number, legal policy links & copyright entity)
