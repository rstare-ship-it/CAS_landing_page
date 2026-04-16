# CAS Landing Page Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the CAS landing page from blue/informational to the "Dark Sovereign" premium consulting aesthetic (warm dark + gold, Playfair Display + Inter, glassmorphism, cursor glow, curtain reveals, staggered scroll animations).

**Architecture:** Complete visual rewrite of 3 files (index.html, styles.css, script.js). Same page structure and content, new design system and effects. No dependencies beyond Google Fonts. Vanilla HTML/CSS/JS.

**Tech Stack:** HTML5, CSS3 (custom properties, backdrop-filter, CSS animations), vanilla JavaScript (IntersectionObserver, requestAnimationFrame)

**Spec:** `docs/superpowers/specs/2026-04-16-cas-landing-page-redesign-design.md`

---

## File Map

| File | Role | Change Type |
|------|------|-------------|
| `index.html` | Page structure and content | Modify — update font imports, nav links, hero markup, add grain/glow elements |
| `styles.css` | All visual styles | Full rewrite — new tokens, colors, typography, effects, responsive |
| `script.js` | Interactions and animations | Full rewrite — cursor glow, curtain reveals, updated observer, hero entrance |

---

### Task 1: Update HTML markup

**Files:**
- Modify: `index.html`

All markup changes in one pass. The content stays the same — we're updating structure, class names, font imports, and adding new effect elements.

- [ ] **Step 1: Update the `<head>` — font imports and preconnects**

Replace the existing Google Fonts link with the new Playfair Display + Inter import:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
```

Remove the old Cormorant Garamond + DM Sans link. Keep the two preconnect links.

- [ ] **Step 2: Update nav — add Sign In, update links**

Replace the nav links section inside `.nav-links`:

```html
<div class="nav-links">
  <a href="#services">Services</a>
  <a href="#approach">Approach</a>
  <a href="#tools">Platform</a>
  <a href="#engage">Contact</a>
  <a href="#" class="btn-sign-in"><span>Sign In</span></a>
</div>
```

Update the mobile menu to match:

```html
<div class="mobile-menu" id="mobileMenu">
  <a href="#services">Services</a>
  <a href="#approach">Approach</a>
  <a href="#tools">Platform</a>
  <a href="#engage">Contact</a>
  <a href="#" class="btn-sign-in" style="margin-top:1rem;display:inline-block"><span>Sign In</span></a>
</div>
```

- [ ] **Step 3: Add skip-to-content link**

Add immediately after `<body>`:

```html
<a href="#main-content" class="skip-link">Skip to content</a>
```

Add `id="main-content"` to the `<main>` tag:

```html
<main id="main-content">
```

- [ ] **Step 4: Restructure hero section**

Replace the entire hero section with:

```html
<!-- Hero -->
<section class="hero">
  <div class="hero-grain"></div>
  <div class="hero-cursor-glow" id="heroCursorGlow"></div>

  <div class="hero-corner-left anim-fade" data-delay="1.2">
    <div class="corner-line"></div>
    <p>ServiceTitan</p>
  </div>
  <div class="hero-corner-right anim-fade" data-delay="1.2">
    <p>Customer Success</p>
    <p>Advisory Services</p>
  </div>

  <div class="hero-content">
    <div class="hero-title-wrap anim-reveal">
      <h1>
        <span class="hero-line hero-line-1">Contractor</span>
        <em class="hero-line hero-line-2">Advisory Services</em>
      </h1>
    </div>
    <div class="hero-sub anim-fade" data-delay="0.8">
      <p class="hero-tagline">Deep product expertise meets industry knowledge. High-impact consulting for ServiceTitan's most complex contractors.</p>
      <div class="hero-ctas">
        <a href="#services" class="btn-primary"><span>Explore Services</span></a>
        <a href="#engage" class="btn-ghost"><span>Get in Touch</span></a>
      </div>
    </div>
  </div>

  <p class="hero-location anim-fade" data-delay="1.4">
    <span class="location-line"></span>
    <span>ServiceTitan &middot; Contractor Advisory Services</span>
  </p>
  <div class="hero-scroll anim-fade" data-delay="1.6">
    <span>Scroll</span>
    <div class="scroll-line"></div>
  </div>
</section>
```

Key changes: removed `.hero-bg` (stock photo), removed `.hero-gradient`, added `.hero-grain` and `.hero-cursor-glow`, added `.hero-line` class to title lines.

- [ ] **Step 5: Update info bar text**

Change the fourth `<p>` in `.info-bar-inner` from:

```html
<p class="anim-fade-up">End-to-End Implementations</p>
```

to:

```html
<p class="anim-fade-up">API-Powered Tools</p>
```

- [ ] **Step 6: Add ambient blobs to services section**

Add inside `.section-services`, right after the opening tag (before `.section-container`):

```html
<div class="ambient-blobs" aria-hidden="true">
  <div class="blob blob-1"></div>
  <div class="blob blob-2"></div>
  <div class="blob blob-3"></div>
</div>
```

- [ ] **Step 7: Add SVG line-draw borders to quote section**

Replace the quote section inner content. Change `.quote-line-top` and `.quote-line-bottom` from `<div>` to SVG:

```html
<div class="quote-inner">
  <svg class="quote-line-svg anim-line-draw" viewBox="0 0 800 2" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" y1="1" x2="800" y2="1" stroke="currentColor" stroke-width="1"/>
  </svg>
  <blockquote class="anim-fade-up">
    &ldquo;We deliver immense value for the largest and most complex challenges and opportunities across the business.&rdquo;
  </blockquote>
  <p class="quote-attr anim-fade-up">&mdash; Contractor Advisory Services Mission</p>
  <svg class="quote-line-svg anim-line-draw" viewBox="0 0 800 2" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" y1="1" x2="800" y2="1" stroke="currentColor" stroke-width="1"/>
  </svg>
</div>
```

Also add the ambient glow div inside `.section-quote`, before `.quote-inner`:

```html
<div class="ambient-glow" aria-hidden="true"></div>
```

- [ ] **Step 8: Add curtain reveal elements to Who We Serve images**

Inside each `.serve-image`, add a curtain div after the `<img>`:

```html
<div class="serve-image">
  <img src="..." alt="..." />
  <div class="image-curtain" aria-hidden="true"></div>
  <div class="serve-image-overlay"></div>
</div>
```

Do this for both `.serve-panel` images.

- [ ] **Step 9: Add curtain reveal to approach image**

Inside `.approach-image`, add after the `<img>`:

```html
<div class="image-curtain" aria-hidden="true"></div>
```

- [ ] **Step 10: Add ambient glow to engage section**

Inside `.section-engage`, change `.engage-glow` to use the shared class:

The existing `<div class="engage-glow"></div>` stays but rename to:

```html
<div class="ambient-glow" aria-hidden="true"></div>
```

- [ ] **Step 11: Add SVG line-draw to footer top**

Replace `.footer-line` with:

```html
<svg class="footer-line-svg anim-line-draw" viewBox="0 0 800 2" preserveAspectRatio="none" aria-hidden="true">
  <line x1="0" y1="1" x2="800" y2="1" stroke="currentColor" stroke-width="1"/>
</svg>
```

- [ ] **Step 12: Verify markup in browser**

Run: `npm start` (or `npx serve -s . -l 3000`)

Open http://localhost:3000. The page will look broken (old CSS, new class names) — that's expected. Verify:
- No console errors
- All sections still present in DOM
- Fonts loading (check Network tab for Playfair Display + Inter)

- [ ] **Step 13: Commit**

```bash
git add index.html
git commit -m "refactor: update HTML markup for Dark Sovereign redesign

Update font imports (Playfair Display + Inter), restructure nav (add Sign In),
remove hero stock photo, add grain/glow/curtain/blob elements, add skip link,
update info bar text. Content unchanged."
```

---

### Task 2: CSS foundation — tokens, reset, base typography, buttons

**Files:**
- Modify: `styles.css` (full rewrite — start from scratch)

- [ ] **Step 1: Write CSS custom properties and reset**

Replace the entire contents of `styles.css` with:

```css
/* ============================================
   CAS Landing Page — Dark Sovereign
   ============================================ */

:root {
  --bg:           #0c0b0a;
  --bg2:          #161412;
  --bg3:          #1e1b17;
  --text:         #faf8f5;
  --text-muted:   #8a7d6b;
  --gold:         #c9a84c;
  --gold-light:   #ddc175;
  --border:       rgba(201,168,76,0.10);
  --border-light: rgba(201,168,76,0.06);
  --font-serif:   'Playfair Display', Georgia, serif;
  --font-sans:    'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
  -webkit-font-smoothing: antialiased;
}

img { display: block; max-width: 100%; }
a { color: inherit; }

/* Skip link */
.skip-link {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: var(--gold);
  color: var(--bg);
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  z-index: 200;
  text-decoration: none;
  transition: top 0.2s;
}
.skip-link:focus {
  top: 1rem;
}
```

- [ ] **Step 2: Add button styles**

Append to `styles.css`:

```css
/* ---- BUTTONS ---- */
.btn-primary {
  display: inline-block;
  padding: 0.75rem 1.8rem;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--bg);
  background: var(--gold);
  border: 1px solid var(--gold);
  transition: background 0.3s, color 0.3s;
  cursor: pointer;
}
.btn-primary:hover {
  background: transparent;
  color: var(--gold);
}
.btn-primary:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}

.btn-ghost {
  display: inline-block;
  padding: 0.75rem 1.8rem;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--text);
  background: transparent;
  border: 1px solid rgba(250,248,245,0.15);
  transition: border-color 0.3s, color 0.3s;
}
.btn-ghost:hover {
  border-color: var(--gold-light);
  color: var(--gold-light);
}
.btn-ghost:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}

.btn-sign-in {
  display: inline-block;
  padding: 0.5rem 1.2rem;
  font-family: var(--font-sans);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--gold);
  background: transparent;
  border: 1px solid rgba(201,168,76,0.3);
  transition: background 0.3s, color 0.3s, border-color 0.3s;
}
.btn-sign-in:hover {
  background: var(--gold);
  color: var(--bg);
  border-color: var(--gold);
}
.btn-sign-in:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}
```

- [ ] **Step 3: Verify in browser**

Check http://localhost:3000. Background should be warm dark (`#0c0b0a`), text warm white. Fonts should be Inter for body.

- [ ] **Step 4: Commit**

```bash
git add styles.css
git commit -m "style: add Dark Sovereign design tokens, reset, and button styles"
```

---

### Task 3: CSS navigation

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add nav styles**

Append to `styles.css`:

```css
/* ---- NAV ---- */
.site-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 50;
  height: 106px;
  padding: 18px 0;
  background: linear-gradient(to bottom,
    rgba(12,11,10,0.98) 0%,
    rgba(12,11,10,0.85) 40%,
    rgba(12,11,10,0.4) 75%,
    rgba(12,11,10,0) 100%);
}
.nav-solid-bg {
  position: absolute; inset: 0; z-index: 0;
  background: rgba(12,11,10,0.95);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.site-nav.scrolled .nav-solid-bg { opacity: 1; }

.nav-inner {
  position: relative; z-index: 1;
  max-width: 1358px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo lockup */
.nav-logo {
  display: flex;
  text-decoration: none;
  flex-shrink: 0;
}
.logo-lockup {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  gap: 0;
}
.logo-text-top {
  font-family: var(--font-sans);
  font-size: 0.5rem;
  font-weight: 600;
  letter-spacing: 0.38em;
  text-transform: uppercase;
  color: rgba(250,248,245,0.35);
  margin-bottom: 4px;
}
.logo-center-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.logo-rule {
  height: 1px;
  width: 20px;
  background: var(--gold);
  opacity: 0.4;
}
.st-helmet {
  width: 32px;
  height: 32px;
  color: var(--gold);
  transition: color 0.3s;
}
.nav-logo:hover .st-helmet { color: var(--gold-light); }
.logo-text-bottom {
  font-family: var(--font-serif);
  font-size: 0.85rem;
  letter-spacing: 0.22em;
  color: var(--gold);
  margin-top: 4px;
}

/* Nav links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}
.nav-links a:not(.btn-sign-in) {
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(250,248,245,0.55);
  transition: color 0.25s;
}
.nav-links a:not(.btn-sign-in):hover { color: var(--gold-light); }
.nav-links a:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}

/* Hamburger */
.nav-hamburger-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  flex-direction: column;
  gap: 5px;
  align-items: flex-end;
}
.nav-hamburger-btn span {
  display: block;
  height: 1.5px;
  background: var(--text);
  transition: 0.3s;
}
.nav-hamburger-btn span:nth-child(1) { width: 24px; }
.nav-hamburger-btn span:nth-child(2) { width: 16px; }
.nav-hamburger-btn span:nth-child(3) { width: 24px; }
.nav-hamburger-btn.active span:nth-child(1) { transform: rotate(45deg) translate(4px, 5px); }
.nav-hamburger-btn.active span:nth-child(2) { opacity: 0; }
.nav-hamburger-btn.active span:nth-child(3) { transform: rotate(-45deg) translate(4px, -5px); }

/* Mobile menu */
.mobile-menu {
  display: none;
  position: fixed;
  top: 106px; left: 0; right: 0; bottom: 0;
  z-index: 49;
  background: rgba(12,11,10,0.97);
  backdrop-filter: blur(20px);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}
.mobile-menu.open {
  opacity: 1;
  pointer-events: auto;
}
.mobile-menu a:not(.btn-sign-in) {
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(250,248,245,0.6);
  transition: color 0.25s;
}
.mobile-menu a:not(.btn-sign-in):hover { color: var(--gold-light); }

/* Footer logo size */
.footer-logo-size .st-helmet {
  width: 36px;
  height: 36px;
}
.footer-logo-size .logo-text-bottom {
  font-size: 0.8rem;
}
```

- [ ] **Step 2: Verify nav in browser**

Check http://localhost:3000. Nav should show gold helmet, gold "Advisory Services" text, updated link styles, "Sign In" button with gold outline.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "style: add Dark Sovereign navigation styles"
```

---

### Task 4: CSS hero section

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add hero styles**

Append to `styles.css`:

```css
/* ---- HERO ---- */
.hero {
  position: relative;
  width: 100%;
  height: 100svh;
  min-height: 600px;
  overflow: hidden;
  background: var(--bg);
}

/* Film grain overlay */
.hero-grain {
  position: absolute; inset: 0; z-index: 0;
  opacity: 0.03;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 128px 128px;
}

/* Cursor-following glow */
.hero-cursor-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  transition: left 0.15s ease-out, top 0.15s ease-out, opacity 0.4s;
  transform: translate(-50%, -50%);
}
.hero:hover .hero-cursor-glow { opacity: 1; }

.hero-corner-left {
  position: absolute;
  top: 8rem; left: 2rem;
  z-index: 2;
}
.hero-corner-left .corner-line {
  height: 1px; width: 28px;
  background: var(--gold);
  opacity: 0.4;
  margin-bottom: 6px;
}
.hero-corner-left p,
.hero-corner-right p {
  font-family: var(--font-sans);
  font-size: 0.6rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(201,168,76,0.4);
  margin: 0;
}
.hero-corner-right {
  position: absolute;
  top: 8rem; right: 2rem;
  z-index: 2;
  text-align: right;
}

.hero-content {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  z-index: 2;
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 2rem clamp(2rem, 5svh, 3.5rem);
}
.hero-title-wrap {
  overflow: hidden;
  margin-bottom: clamp(1rem, 3vw, 1.75rem);
}
.hero h1 {
  font-family: var(--font-serif);
  font-size: clamp(3.5rem, 12vw, 8.5rem);
  font-weight: 400;
  line-height: 0.92;
  margin: 0;
}
.hero-line {
  display: block;
}
.hero-line-1 {
  color: var(--text);
}
.hero-line-2 {
  color: var(--gold);
  padding-left: clamp(0.5rem, 3vw, 2.5rem);
}
.hero-sub {
  max-width: 520px;
}
.hero-tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.15rem, 2.5vw, 1.6rem);
  color: var(--text-muted);
  font-weight: 400;
  line-height: 1.55;
  margin: 0 0 1.5rem;
}
.hero-ctas {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.hero-location {
  position: absolute;
  bottom: 2.6rem; left: 2rem;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}
.location-line {
  display: inline-block;
  width: 18px; height: 1px;
  background: rgba(201,168,76,0.35);
  flex-shrink: 0;
}
.hero-location span:last-child {
  font-family: var(--font-sans);
  font-size: 0.6rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(201,168,76,0.4);
}

.hero-scroll {
  position: absolute;
  bottom: 2.5rem; right: 2rem;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.hero-scroll span {
  font-family: var(--font-sans);
  font-size: 0.55rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(201,168,76,0.35);
  writing-mode: vertical-lr;
}
.scroll-line {
  width: 1px; height: 40px;
  background: linear-gradient(to bottom, rgba(201,168,76,0.5), transparent);
}

/* Hero parallax targets */
.hero-content,
.hero-corner-left,
.hero-corner-right,
.hero-location,
.hero-scroll {
  will-change: transform, opacity;
}
```

- [ ] **Step 2: Verify hero in browser**

Check http://localhost:3000. Hero should be full viewport with warm dark background (no photo), gold title text, gold corner labels, film grain texture barely visible.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "style: add Dark Sovereign hero section with grain and cursor glow"
```

---

### Task 5: CSS info bar + shared section styles

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add info bar and shared section styles**

Append to `styles.css`:

```css
/* ---- INFO BAR ---- */
.info-bar {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 1.5rem 2rem;
}
.info-bar-inner {
  max-width: 1220px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.info-bar p {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0;
}

/* ---- SHARED SECTION STYLES ---- */
.section-container {
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 2rem;
}
.section-label {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 0 0 1.25rem;
  display: flex;
  align-items: center;
  gap: 10px;
}
.label-line {
  width: 28px; height: 1px;
  background: var(--gold);
  display: inline-block;
  opacity: 0.5;
}
.section-header {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 4rem;
  align-items: baseline;
  margin-bottom: 4rem;
}
.section-header h2,
.section-container h2 {
  font-family: var(--font-serif);
  font-size: clamp(2.8rem, 6vw, 5rem);
  color: var(--text);
  line-height: 0.92;
  font-weight: 400;
  margin: 0;
}
.section-header h2 em,
.section-container h2 em {
  color: var(--gold);
  font-style: italic;
}
.section-intro {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.05rem, 2vw, 1.35rem);
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0;
}

/* Ambient glow (reusable) */
.ambient-glow {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at center bottom, rgba(201,168,76,0.06) 0%, transparent 60%);
  pointer-events: none;
}

/* Ambient blobs (reusable) */
.ambient-blobs {
  position: absolute; inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  animation: blobDrift 8s ease-in-out infinite;
}
.blob-1 {
  width: 200px; height: 200px;
  background: rgba(201,168,76,0.10);
  top: 20%; left: 15%;
}
.blob-2 {
  width: 150px; height: 150px;
  background: rgba(201,168,76,0.06);
  top: 50%; right: 20%;
  animation-delay: -3s;
  animation-duration: 10s;
}
.blob-3 {
  width: 120px; height: 120px;
  background: rgba(201,168,76,0.08);
  bottom: 15%; left: 40%;
  animation-delay: -5s;
  animation-duration: 12s;
}
@keyframes blobDrift {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(15px, -10px); }
  66% { transform: translate(-10px, 15px); }
}
```

- [ ] **Step 2: Verify in browser**

Info bar should show gold hairline borders, gold muted text. Section headings should use Playfair Display with gold italic accents.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "style: add info bar, shared section styles, ambient blobs/glow"
```

---

### Task 6: CSS services section with glassmorphism

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add services section styles**

Append to `styles.css`:

```css
/* ---- SERVICES SECTION ---- */
.section-services {
  padding: clamp(5rem, 10vw, 9rem) 0;
  position: relative;
  overflow: hidden;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border);
}
.service-card {
  background: rgba(250,248,245,0.02);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  cursor: default;
  transition: background 0.4s, transform 0.3s, border-color 0.3s;
  border: 1px solid transparent;
}
.service-card:hover {
  background: rgba(250,248,245,0.04);
  border-color: rgba(201,168,76,0.15);
  transform: translateY(-2px);
}
.service-card-bg {
  display: none; /* replaced by glassmorphism */
}
.service-icon {
  color: var(--gold);
  margin-bottom: 1.5rem;
  opacity: 0.6;
  transition: opacity 0.3s;
}
.service-card:hover .service-icon { opacity: 1; }
.service-card-content { position: relative; z-index: 1; }
.service-card-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.6rem;
  gap: 1rem;
}
.service-card-header h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--text);
  font-weight: 400;
  margin: 0;
}
.service-price {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  color: var(--gold);
  flex-shrink: 0;
}
.service-card-content p {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(0.9rem, 1.5vw, 1.1rem);
  line-height: 1.65;
  color: var(--text-muted);
  margin: 0;
}

.services-footer {
  padding-top: 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  margin-top: 1px;
  flex-wrap: wrap;
  gap: 1rem;
}
.services-footer p {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0;
}
.services-footer a {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
  transition: gap 0.3s;
}
.services-footer a:hover { gap: 18px; }
.services-footer a:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}
.footer-link-line {
  display: inline-block;
  width: 32px; height: 1px;
  background: var(--gold);
}
```

- [ ] **Step 2: Verify in browser**

Services grid should show frosted glass cards (3 columns on desktop) with gold icons, gold prices, lift-on-hover. Ambient blobs should drift behind.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "style: add glassmorphism services grid"
```

---

### Task 7: CSS quote, who we serve, and approach sections

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add quote section styles**

Append to `styles.css`:

```css
/* ---- QUOTE ---- */
.section-quote {
  background: var(--bg2);
  padding: clamp(5rem, 10vw, 9rem) 2rem;
  position: relative;
  overflow: hidden;
}
.quote-inner {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
}
.quote-inner blockquote {
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 3.5vw, 2.6rem);
  color: var(--text);
  font-weight: 400;
  font-style: italic;
  line-height: 1.4;
  margin: 0;
  padding: 0;
  border: none;
}
.quote-attr {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 2rem 0 0;
}

/* SVG line-draw borders (animation handled by .anim-line-draw in Task 9) */
.quote-line-svg {
  display: block;
  width: 100%;
  height: 2px;
  color: rgba(201,168,76,0.25);
}
.quote-line-svg:first-child { margin-bottom: 3.5rem; }
.quote-line-svg:last-child { margin-top: 3.5rem; }
```

- [ ] **Step 2: Add who we serve styles**

Append to `styles.css`:

```css
/* ---- WHO WE SERVE (dual image strip) ---- */
.section-serve {
  padding: 0;
  background: var(--bg);
}
.serve-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: var(--border);
}
.serve-panel {
  background: var(--bg);
  position: relative;
  overflow: hidden;
}
.serve-image {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
}
.serve-image img {
  width: 100%; height: 130%;
  object-fit: cover;
  filter: brightness(0.45) saturate(0.8);
  transition: transform 0.6s ease, filter 0.6s ease;
}
.serve-panel:hover .serve-image img {
  transform: scale(1.03);
  filter: brightness(0.55) saturate(0.85);
}
.serve-image-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(12,11,10,0.85) 100%);
  z-index: 2;
}

/* Image curtain reveal */
.image-curtain {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: var(--bg);
  z-index: 3;
  transform: translateX(0);
  transition: transform 2s cubic-bezier(0.16, 1, 0.3, 1);
}
.image-curtain.revealed {
  transform: translateX(100%);
}

.serve-caption {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 1.5rem 2rem;
  z-index: 4;
}
.serve-caption-label {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--gold);
  display: block;
  margin-bottom: 0.4rem;
}
.serve-caption p {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1rem;
  line-height: 1.5;
  color: rgba(250,248,245,0.6);
  margin: 0;
  max-width: 360px;
}
```

- [ ] **Step 3: Add approach section styles**

Append to `styles.css`:

```css
/* ---- APPROACH ---- */
.section-approach {
  padding: clamp(5rem, 10vw, 9rem) 0;
  position: relative;
  overflow: hidden;
}
.approach-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 5rem;
  align-items: start;
}
.approach-list { display: flex; flex-direction: column; }
.approach-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 2rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--border);
}
.approach-label {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-transform: uppercase;
  flex-shrink: 0;
}
.approach-value {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  letter-spacing: 0.04em;
  color: var(--text);
  text-align: right;
}
.approach-contact {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-light);
}
.approach-contact-label {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--text);
  font-weight: 400;
  margin: 0 0 0.75rem;
}
.approach-contact-detail {
  font-family: var(--font-serif);
  font-size: 1rem;
  color: var(--text-muted);
  margin: 0.3rem 0;
}

.approach-image {
  position: relative;
  aspect-ratio: 4/5;
  overflow: hidden;
}
.approach-image img {
  width: 100%; height: 130%;
  object-fit: cover;
  filter: brightness(0.5) saturate(0.85);
}
.approach-image-gradient {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 60%, rgba(12,11,10,0.8) 100%);
}
.approach-image-cta {
  position: absolute;
  bottom: 2rem; left: 2rem; right: 2rem;
  z-index: 4;
}
```

- [ ] **Step 4: Verify in browser**

Quote should have SVG borders (not yet animated — JS comes later), warm glow. Who We Serve images should have warm dark overlay. Approach list should have gold hairline borders.

- [ ] **Step 5: Commit**

```bash
git add styles.css
git commit -m "style: add quote, who-we-serve, and approach section styles"
```

---

### Task 8: CSS tools, engage, and footer sections

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add tools section styles**

Append to `styles.css`:

```css
/* ---- TOOLS ---- */
.section-tools {
  background: var(--bg2);
  padding: clamp(5rem, 10vw, 9rem) 0;
  position: relative;
  overflow: hidden;
}
.tools-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1px;
  background: var(--border);
  max-width: 900px;
  margin: 0 auto;
}
.tool-card {
  background: rgba(250,248,245,0.02);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: background 0.3s, border-color 0.3s;
  cursor: default;
  border: 1px solid transparent;
}
.tool-card:hover {
  background: rgba(250,248,245,0.04);
  border-color: rgba(201,168,76,0.12);
}
.tool-icon {
  color: var(--gold);
  opacity: 0.5;
  transition: opacity 0.3s;
}
.tool-card:hover .tool-icon { opacity: 1; }
.tool-name {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--text);
  font-weight: 400;
}
.tool-status {
  font-family: var(--font-sans);
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-muted);
  opacity: 0.5;
}
```

- [ ] **Step 2: Add engage section styles**

Append to `styles.css`:

```css
/* ---- ENGAGE / CTA ---- */
.section-engage {
  padding: clamp(6rem, 12vw, 10rem) 0;
  position: relative;
  overflow: hidden;
}
.engage-inner { position: relative; }
.engage-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border);
  max-width: 1000px;
  margin: 0 auto;
}
.engage-card {
  background: var(--bg);
  padding: 2.5rem;
  position: relative;
  transition: background 0.3s;
}
.engage-card:hover { background: var(--bg2); }
.engage-card-number {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  color: var(--gold);
  opacity: 0.2;
  font-weight: 400;
  display: block;
  margin-bottom: 1rem;
  line-height: 1;
}
.engage-card h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--text);
  font-weight: 400;
  margin: 0 0 0.75rem;
}
.engage-card p {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--text-muted);
  margin: 0;
}

.engage-cta .btn-primary:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}
```

- [ ] **Step 3: Add footer styles**

Append to `styles.css`:

```css
/* ---- FOOTER ---- */
.site-footer {
  background: var(--bg2);
  position: relative;
  overflow: hidden;
}
.footer-watermark {
  position: absolute;
  bottom: -2rem;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-serif);
  font-size: clamp(6rem, 18vw, 14rem);
  font-style: italic;
  color: rgba(201,168,76,0.03);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
  line-height: 1;
}

/* SVG footer line (animation handled by .anim-line-draw in Task 9) */
.footer-line-svg {
  display: block;
  width: 100%;
  height: 2px;
  color: rgba(201,168,76,0.3);
}
/* Hide old .footer-line if still in markup */
.footer-line { display: none; }

.footer-inner {
  max-width: 1220px;
  margin: 0 auto;
  padding: clamp(3.5rem, 7vw, 6rem) 2rem clamp(2.5rem, 5vw, 4rem);
}
.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 3rem 4rem;
  margin-bottom: clamp(3rem, 6vw, 5rem);
}
.footer-brand .footer-tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--text-muted);
  max-width: 240px;
  margin: 0;
}
.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.footer-col-title {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 0 0 1rem;
}
.footer-col a {
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  transition: color 0.2s;
}
.footer-col a:hover { color: var(--gold-light); }
.footer-col a:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 2px;
}
.footer-detail {
  font-family: var(--font-serif);
  font-size: 0.9rem;
  color: var(--text);
  font-weight: 400;
  margin: 0;
}
.footer-bottom {
  border-top: 1px solid var(--border);
  padding-top: 1.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.footer-bottom p {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  color: rgba(138,125,107,0.4);
  margin: 0;
}
.footer-muted { color: rgba(138,125,107,0.25) !important; }
```

- [ ] **Step 4: Verify in browser**

All sections should be styled. Tools should show glass cards. Engage should have warm background. Footer should have gold watermark barely visible behind.

- [ ] **Step 5: Commit**

```bash
git add styles.css
git commit -m "style: add tools, engage, and footer section styles"
```

---

### Task 9: CSS animation classes and stagger delays

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add animation classes**

Append to `styles.css`:

```css
/* ---- ANIMATIONS ---- */
/* Elements start hidden, JS adds .in-view to trigger */
.anim-fade {
  opacity: 0;
  transition: opacity 0.8s ease;
}
.anim-fade.in-view { opacity: 1; }

.anim-fade-up {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.anim-fade-up.in-view {
  opacity: 1;
  transform: translateY(0);
}

.anim-fade-left {
  opacity: 0;
  transform: translateX(-16px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.anim-fade-left.in-view {
  opacity: 1;
  transform: translateX(0);
}

/* Hero text mask reveal */
.anim-reveal {
  overflow: hidden;
}
.anim-reveal .hero-line {
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.anim-reveal.in-view .hero-line {
  transform: translateY(0);
}
.anim-reveal.in-view .hero-line-2 {
  transition-delay: 0.15s;
}

/* Fallback for non-hero anim-reveal (section headers etc.) */
.anim-reveal > *:not(.hero-line) {
  transform: translateY(105%);
  transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.anim-reveal.in-view > *:not(.hero-line) {
  transform: translateY(0);
}

/* Line draw (for SVG elements — triggered by .in-view added via JS) */
.anim-line-draw line {
  stroke-dasharray: 800;
  stroke-dashoffset: 800;
  transition: stroke-dashoffset 3s cubic-bezier(0.16, 1, 0.3, 1);
}
.anim-line-draw.in-view line {
  stroke-dashoffset: 0;
}

/* Scale-X (kept for any remaining elements) */
.anim-scale-x {
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
}
.anim-scale-x.in-view { transform: scaleX(1); }

.anim-scale-x-right {
  transform-origin: right;
  transform: scaleX(0);
  transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
}
.anim-scale-x-right.in-view { transform: scaleX(1); }

/* Stagger children */
.services-grid .service-card:nth-child(2) { transition-delay: 0.1s; }
.services-grid .service-card:nth-child(3) { transition-delay: 0.2s; }
.services-grid .service-card:nth-child(4) { transition-delay: 0.3s; }
.services-grid .service-card:nth-child(5) { transition-delay: 0.4s; }
.services-grid .service-card:nth-child(6) { transition-delay: 0.5s; }

.engage-grid .engage-card:nth-child(2) { transition-delay: 0.1s; }
.engage-grid .engage-card:nth-child(3) { transition-delay: 0.2s; }
.engage-grid .engage-card:nth-child(4) { transition-delay: 0.3s; }

.tools-grid .tool-card:nth-child(2) { transition-delay: 0.08s; }
.tools-grid .tool-card:nth-child(3) { transition-delay: 0.16s; }
.tools-grid .tool-card:nth-child(4) { transition-delay: 0.24s; }
.tools-grid .tool-card:nth-child(5) { transition-delay: 0.32s; }
```

- [ ] **Step 2: Commit**

```bash
git add styles.css
git commit -m "style: add animation classes, stagger delays, line-draw"
```

---

### Task 10: CSS responsive breakpoints and reduced motion

**Files:**
- Modify: `styles.css` (append)

- [ ] **Step 1: Add responsive styles and reduced motion**

Append to `styles.css`:

```css
/* ---- RESPONSIVE ---- */
@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .tools-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .engage-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .nav-links { display: none; }
  .nav-hamburger-btn { display: flex; }
  .mobile-menu { display: flex; }

  .hero-corner-left,
  .hero-corner-right,
  .hero-location,
  .hero-scroll { display: none; }

  .hero h1 {
    font-size: clamp(3rem, 14vw, 5rem);
  }

  .section-header {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .approach-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .info-bar-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .tools-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }

  .serve-grid { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .services-grid { grid-template-columns: 1fr; }
  .engage-grid { grid-template-columns: 1fr; }
  .tools-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; }
  .hero-ctas { flex-direction: column; gap: 1rem; }
  .hero-ctas a { text-align: center; }
}

/* ---- REDUCED MOTION ---- */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .anim-fade,
  .anim-fade-up,
  .anim-fade-left {
    opacity: 1;
    transform: none;
  }

  .anim-reveal .hero-line,
  .anim-reveal > * {
    transform: none;
  }

  .anim-line-draw line {
    stroke-dashoffset: 0;
  }

  .anim-scale-x,
  .anim-scale-x-right {
    transform: scaleX(1);
  }

  .image-curtain {
    transform: translateX(100%);
  }

  .hero-cursor-glow {
    display: none;
  }

  .blob {
    animation: none;
  }
}
```

- [ ] **Step 2: Verify responsive in browser**

Resize to mobile widths. Check: hamburger menu appears, hero title scales down, grids collapse to single column, no horizontal scroll.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "style: add responsive breakpoints and prefers-reduced-motion"
```

---

### Task 11: JavaScript — full rewrite

**Files:**
- Modify: `script.js` (full rewrite)

- [ ] **Step 1: Rewrite script.js**

Replace the entire contents of `script.js` with:

```js
/* ============================================
   CAS Landing Page — Dark Sovereign Interactions
   ============================================ */

(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Scroll-triggered animations via IntersectionObserver ----
  var animEls = document.querySelectorAll(
    '.anim-fade, .anim-fade-up, .anim-fade-left, .anim-reveal, ' +
    '.anim-scale-x, .anim-scale-x-right, .anim-line-draw'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    animEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  // ---- Image curtain reveal via IntersectionObserver ----
  var curtains = document.querySelectorAll('.image-curtain');

  if (curtains.length && 'IntersectionObserver' in window) {
    var curtainObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          curtainObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });

    curtains.forEach(function (curtain) {
      curtainObserver.observe(curtain);
    });
  } else {
    curtains.forEach(function (c) { c.classList.add('revealed'); });
  }

  // ---- Hero cursor-following glow ----
  var hero = document.querySelector('.hero');
  var cursorGlow = document.getElementById('heroCursorGlow');

  if (hero && cursorGlow && !reducedMotion) {
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      cursorGlow.style.left = (e.clientX - rect.left) + 'px';
      cursorGlow.style.top = (e.clientY - rect.top) + 'px';
    });
  }

  // ---- Hero parallax fade on scroll ----
  var heroContent = document.querySelector('.hero-content');
  var heroCornerL = document.querySelector('.hero-corner-left');
  var heroCornerR = document.querySelector('.hero-corner-right');
  var heroLocation = document.querySelector('.hero-location');
  var heroScroll = document.querySelector('.hero-scroll');

  function updateHeroParallax() {
    if (!hero || reducedMotion) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var heroH = hero.offsetHeight;
    var progress = Math.min(scrollY / (heroH * 0.6), 1);

    if (heroContent) {
      heroContent.style.opacity = 1 - progress * 1.5;
      heroContent.style.transform = 'translateY(' + (-scrollY * 0.25) + 'px)';
    }
    var cornerOpacity = Math.max(0, 1 - progress * 2.5);
    if (heroCornerL) heroCornerL.style.opacity = cornerOpacity;
    if (heroCornerR) heroCornerR.style.opacity = cornerOpacity;
    if (heroLocation) heroLocation.style.opacity = cornerOpacity;
    if (heroScroll) {
      heroScroll.style.opacity = Math.max(0, 1 - progress * 3);
    }
  }

  // ---- Image parallax for serve/approach images ----
  var parallaxImages = document.querySelectorAll('.serve-image img, .approach-image img');

  function updateImageParallax() {
    if (reducedMotion) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    parallaxImages.forEach(function (img) {
      var rect = img.parentElement.getBoundingClientRect();
      var viewH = window.innerHeight;
      if (rect.top < viewH && rect.bottom > 0) {
        var progress = (viewH - rect.top) / (viewH + rect.height);
        var shift = (progress - 0.5) * -30; // ~15% of overflow
        img.style.transform = 'translateY(' + shift + 'px)';
      }
    });
  }

  // ---- Nav background on scroll ----
  var nav = document.getElementById('siteNav');

  function updateNav() {
    if (!nav) return;
    if ((window.pageYOffset || document.documentElement.scrollTop) > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Throttled scroll handler
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateHeroParallax();
        updateImageParallax();
        updateNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ---- Mobile hamburger menu ----
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Hero entrance animation ----
  window.addEventListener('load', function () {
    setTimeout(function () {
      var heroReveal = document.querySelector('.hero .anim-reveal');
      if (heroReveal) heroReveal.classList.add('in-view');
    }, 300);

    setTimeout(function () {
      document.querySelectorAll('.hero .anim-fade').forEach(function (el) {
        el.classList.add('in-view');
      });
    }, 800);
  });
})();
```

- [ ] **Step 2: Verify all interactions in browser**

Check http://localhost:3000:

1. **Hero text reveal** — title lines should slide up on page load with stagger
2. **Cursor glow** — move mouse over hero, gold glow follows
3. **Scroll parallax** — hero content fades/shifts up on scroll
4. **Nav blur** — scroll down, nav gets solid blurred background
5. **Scroll reveal** — sections fade-up as they enter viewport
6. **Curtain reveal** — who-we-serve images should have curtain slide away on scroll
7. **Image parallax** — who-we-serve and approach images shift subtly as you scroll past them
8. **Line draw** — quote section SVG borders should draw on scroll
8. **Mobile menu** — resize to mobile, hamburger opens/closes overlay
9. **Reduced motion** — in DevTools, enable `prefers-reduced-motion`, reload — all animations should be instant

- [ ] **Step 3: Commit**

```bash
git add script.js
git commit -m "feat: rewrite JS for Dark Sovereign interactions

Cursor-following glow, image curtain reveals, updated IntersectionObserver
for line-draw SVGs, hero text mask reveal, reduced-motion support."
```

---

### Task 12: Final browser verification and cleanup

**Files:**
- Possibly modify: `index.html`, `styles.css`

- [ ] **Step 1: Full-page walkthrough at desktop (1440px)**

Open http://localhost:3000 at full desktop width. Walk through every section top to bottom:

1. Nav: gold logo, gold Sign In button, links hover to gold
2. Hero: dark bg, grain texture, cursor glow, text reveal on load, gold title
3. Info bar: gold hairlines, muted text
4. Services: glass cards, blobs behind, stagger reveal, hover lift
5. Quote: SVG line-draw, ambient glow, italic blockquote
6. Who We Serve: curtain reveal, parallax on images, gold captions
7. Approach: gold hairline rows, image with curtain, CTA overlay
8. Tools: glass cards, centered, status labels
9. Engage: ambient glow, step cards, CSSA Queue button
10. Footer: gold watermark, line-draw top border, gold column titles

Fix any visual issues found.

- [ ] **Step 2: Mobile walkthrough (375px)**

Resize to 375px width:

1. Hamburger menu works, overlay opens/closes
2. Hero: no corner labels, title scales down, CTAs stack
3. All grids collapse to single column
4. No horizontal scroll
5. Footer stacks to single column

Fix any responsive issues found.

- [ ] **Step 3: Accessibility check**

1. Tab through entire page — all interactive elements should get visible gold focus ring
2. Skip link: press Tab on page load — "Skip to content" should appear
3. Screen reader: all images have alt text, aria-hidden on decorative elements (blobs, grain, glow, curtains)

Fix any accessibility issues found.

- [ ] **Step 4: Commit any fixes**

```bash
git add index.html styles.css script.js
git commit -m "fix: final visual and accessibility cleanup"
```

Skip this commit if no changes were needed.

- [ ] **Step 5: Add .superpowers to .gitignore**

Check if `.superpowers/` is in `.gitignore`. If not:

```bash
echo ".superpowers/" >> .gitignore
git add .gitignore
git commit -m "chore: add .superpowers/ to gitignore"
```
