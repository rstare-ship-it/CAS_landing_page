# CAS Landing Page Redesign — Design Spec

**Date:** 2026-04-16
**Status:** Approved
**Direction:** Dark Sovereign

---

## Overview

Redesign the CAS landing page from an informational marketing page into a premium consulting portal front door. The page introduces Contractor Advisory Services, communicates premium value, and provides a login entry point to an authenticated product suite (housed in a separate repo).

### Scope

- **In scope:** Visual redesign of the existing landing page (index.html, styles.css, script.js). Same content, new design system, new effects, new typography/color.
- **Out of scope:** Authentication, admin portal, customer product pages (separate repo). No new sections or content changes beyond what's specified.

### Audience

- **Primary:** Customers (contractors, CSMs, account managers) learning about CAS — who we are, what we offer, how to engage
- **Secondary:** Customers logging into the product suite for their deliverables, and CAS team members logging into the admin portal
- **Hybrid model:** The page markets CAS first, then provides a login entry point for both customers and team

### Branding

CAS-first with ServiceTitan endorsement. CAS has its own premium visual identity (dark + gold) distinct from ServiceTitan's standard blue. ServiceTitan name/logo present but not dominant.

---

## Design System: Dark Sovereign

### Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0c0b0a` | Page background — warm near-black |
| `--bg2` | `#161412` | Elevated surfaces, cards, footer |
| `--bg3` | `#1e1b17` | Hover states, active cards |
| `--text` | `#faf8f5` | Primary text — warm white |
| `--text-muted` | `#8a7d6b` | Secondary text, descriptions |
| `--gold` | `#c9a84c` | Primary accent — CTAs, labels, highlights |
| `--gold-light` | `#ddc175` | Hover states, emphasized accent text |
| `--border` | `rgba(201,168,76,0.10)` | Subtle warm borders |
| `--border-light` | `rgba(201,168,76,0.06)` | Lighter dividers |

### Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Headlines | Playfair Display | 400 (Regular), 500 (Medium) | Serif, italic for accented words |
| Body | Inter | 300–600 | Clean, versatile at small sizes |
| Labels/Nav | Inter | 500–600 | Uppercase, letter-spaced |

**Google Fonts import:**
```
Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700
```

### Key Shifts from Current

- Blue (`#2b88ed`) → Gold (`#c9a84c`)
- Cormorant Garamond → Playfair Display (more authority, less delicacy)
- DM Sans → Inter (cleaner at small sizes)
- Cold dark (`#080b10` blue undertones) → Warm dark (`#0c0b0a` brown undertones)
- Stock hero photo → Pure typographic hero with negative space

---

## Effects System

### 1. Glassmorphism Cards (Services, Tools)

- Frosted glass: `background: rgba(250,248,245,0.03)`, `backdrop-filter: blur(20px)`
- Border: `1px solid rgba(201,168,76,0.12)`, brightens to `0.25` on hover
- Hover: `translateY(-2px)` lift
- Behind cards: 2-3 warm gold blobs (`rgba(201,168,76,0.15)`, `filter: blur(60px)`) with slow drift animation (6s ease-in-out infinite)

### 2. Ambient Gold Glow (CTA, Quote)

- Radial gradient: `radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)`
- Subtle pulse: opacity 0.6→1.0 over 4s ease-in-out infinite
- Applied behind section headlines in CTA and quote blocks

### 3. Staggered Scroll Reveal (All grids)

- IntersectionObserver with `threshold: 0.15`, `rootMargin: '0px 0px -40px 0px'`
- Base animation: `opacity: 0; transform: translateY(24px)` → `opacity: 1; translateY(0)`
- Duration: 700ms ease-out
- Stagger: 100-150ms between siblings via `transition-delay`

### 4. Image Curtain Reveal + Parallax (Who We Serve, Approach)

- Curtain: solid `#0c0b0a` panel over image, slides right on scroll entry via `transform: translateX(0)` → `translateX(100%)`, 2s cubic-bezier(0.16,1,0.3,1)
- Parallax: inner image is 130% height, shifts `translateY` based on scroll position (multiplier ~0.15)

### 5. Cursor-Following Glow (Hero)

- 200px diameter radial gradient: `rgba(201,168,76,0.06)` center to transparent
- Follows cursor with CSS transition `left/top 0.15s ease-out`
- Only on hero section (avoid overuse)

### 6. Line Draw Animation (Quote, Dividers)

- SVG `stroke-dasharray`/`stroke-dashoffset` animation
- Triggered on scroll entry, 3s duration with cubic-bezier(0.16,1,0.3,1)
- Horizontal rules: `transform: scaleX(0)` → `scaleX(1)`, 1.5s from center

### 7. Hero Text Mask Reveal

- Each line wrapped in overflow:hidden container
- Lines animate `translateY(110%)` → `translateY(0)`, 900ms cubic-bezier(0.16,1,0.3,1)
- 150ms stagger between lines
- Subtitle fades in 600ms after last line

### 8. Film Grain + Hairline Rules (Global)

- SVG feTurbulence noise overlay at 2-4% opacity on dark surfaces
- Gold hairline rules (`rgba(201,168,76,0.08)`) replace all heavy borders
- Horizontal rules use gradient: `transparent → rgba(201,168,76,0.2) → transparent`

### Accessibility

- All animations respect `prefers-reduced-motion: reduce` — disable transforms, reduce to simple fades or instant display
- Color contrast: `#faf8f5` on `#0c0b0a` = 18.1:1 (AAA). `#c9a84c` on `#0c0b0a` = 7.2:1 (AAA). `#8a7d6b` on `#0c0b0a` = 4.6:1 (AA).
- Focus states: visible gold outline on all interactive elements
- Keyboard navigation: full tab support, skip-to-content link

---

## Section Layout (10 sections, same order as current)

### 01 — Navigation

- Fixed top, blurs on scroll (backdrop-filter)
- Logo: CAS wordmark with ST helmet in monochrome gold
- Links: Services, Approach, Platform, Contact
- **New:** "Sign In" button (gold outline) replacing "Request Consultation"
- Mobile: hamburger menu unchanged

### 02 — Hero

- **Remove stock photo entirely** — pure dark background with film grain texture
- Cursor-following gold glow on background
- Corner labels: "ServiceTitan" (left), "Customer Success / Advisory Services" (right) — styled in gold
- Hero title: Playfair Display, clip-mask reveal animation
- Tagline: italic, warm muted color
- CTAs: "Explore Services" (gold filled) + "Get in Touch" (ghost)
- Scroll indicator: vertical text + gold gradient line (bottom right)
- Full viewport height (`100svh`, min 600px)

### 03 — Info Bar

- Four items: "Industry Experts & Product Specialists", "Paid Consulting Engagements", "Enterprise & Multi-Tenant Focus", "API-Powered Tools"
- Gold hairline top/bottom borders
- Items stagger-fade on scroll

### 04 — Services

- Section label: "What We Do" with gold line
- Header: split grid — title left ("Our Services"), intro paragraph right
- 3-column grid (6 cards, 2 rows)
- Glassmorphism cards with ambient gold blobs behind
- Each card: SVG icon (gold), title, price (gold), description
- Stagger reveal on scroll
- Footer: "Scope and pricing vary" + "Request a Scope Call" link with expanding line

### 05 — Quote

- Elevated surface background (`--bg2`)
- SVG line-draw borders top and bottom
- Warm ambient glow behind quote text
- Blockquote: Playfair Display italic
- Attribution: gold uppercase

### 06 — Who We Serve

- Two-panel grid (50/50)
- Each panel: image with curtain-reveal + parallax, dark overlay, caption
- Left: "Office & Dispatch" — CSRs, dispatchers, office managers
- Right: "Owners & Leadership" — business owners, data-driven decisions
- Stacks to single column on mobile

### 07 — Approach

- Section label: "Our Approach" with gold line
- Header: title ("Who We Are") + intro paragraph
- Two-column layout: attribute list (left) + image with curtain reveal (right)
- 5 attribute rows: Background, Expertise, Role, Focus, Method
- Below attributes: "Scope of Work" subsection with 4 bullet points
- Image has "Work With Us" CTA overlay

### 08 — Tools / Platform

- Elevated surface background (`--bg2`)
- Centered header: "Tools & Applications"
- 5-column grid (5 tool cards)
- Glass treatment on cards
- Each card: icon, name, status label
- Cards will eventually link to the separate product suite repo

### 09 — Engage CAS

- Ambient gold glow behind section
- Centered header: "How to Engage CAS"
- 4-column grid (4 steps)
- Each card: large number (gold, low opacity), title, description
- CTA: "Open CSSA Queue" (gold filled, opens Salesforce)

### 10 — Footer

- Elevated surface background
- Line-draw animation on top rule
- Large watermark text: "Advisory Services" in gold at very low opacity
- 4-column grid: brand + tagline, Navigate links, Resources links, Team info
- Bottom bar: copyright + "Internal Use"

---

## Technical Approach

### Stack

- Vanilla HTML/CSS/JS — no framework (matches current approach and Ryan's build patterns)
- Single `index.html`, `styles.css`, `script.js`
- Google Fonts loaded with `font-display: swap`

### Performance

- No external dependencies beyond Google Fonts
- All animations use `transform` and `opacity` only (GPU-composited)
- IntersectionObserver for scroll triggers (no scroll event listeners for animations)
- Hero parallax uses throttled rAF scroll listener (matches current pattern)
- Film grain via inline SVG data URI (no additional HTTP request)

### Responsive Breakpoints

| Breakpoint | Behavior |
|-----------|----------|
| > 1024px | Full desktop layout, 3-col services, 5-col tools |
| 768–1024px | 2-col services, stacked approach, 3-col tools |
| < 768px | Single column everything, hamburger nav, stacked CTAs |
| < 480px | Tighter padding, single column tools/engage |

### Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge — last 2 versions)
- `backdrop-filter` has good support; no polyfill needed
- `svh` units with `vh` fallback
- Graceful degradation for `prefers-reduced-motion`

---

## Integration Notes

- **Sign In button:** Links to auth URL in the separate product suite repo. For now, can be a `#` placeholder or configurable URL.
- **Tool cards:** Each card's `href` will point to the deployed product app URL when ready. Same pattern as current `data-coming-soon` approach.
- **Merge strategy:** When the product suite is ready, either: (a) this landing page becomes the unauthenticated public face, product suite is a separate app behind auth, or (b) repos merge and this becomes the marketing route of a single app. Decision deferred — both work with this design.

---

## Files Modified

| File | Changes |
|------|---------|
| `index.html` | Update font imports, update nav (add Sign In, remove Request Consultation), update info bar text, restructure for new class names, add grain overlay element, add cursor-glow element to hero |
| `styles.css` | Complete rewrite — new tokens, new color system, glassmorphism styles, animation classes, responsive breakpoints, grain overlay, glow effects |
| `script.js` | Add cursor-following glow, update IntersectionObserver for stagger delays, add curtain reveal logic, add line-draw trigger, keep existing parallax/nav/hamburger/smooth-scroll |
