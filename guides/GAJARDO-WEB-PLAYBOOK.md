# THE GAJARDO PLAYBOOK
### How Gajardo Web Studio builds websites that make people stop scrolling — 2D, motion and full 3D

> **Version 1.0 · December 2026 · Gajardo Web Studio**
> One document. Every step. From the first WhatsApp with the client to the public Netlify link and the showcase reel.
> Written so that a human *or* Claude can pick it up cold and ship a site that looks like a €15k agency build.

---

## TABLE OF CONTENTS

0. [How to use this playbook](#0-how-to-use-this-playbook)
1. [The Gajardo Standard (non-negotiables)](#1-the-gajardo-standard-non-negotiables)
2. [Phase 1 — Brief & Design Read](#2-phase-1--brief--design-read)
3. [Phase 2 — Reference Hunting](#3-phase-2--reference-hunting)
4. [Phase 3 — Typography & Font Hunting](#4-phase-3--typography--font-hunting)
5. [Phase 4 — Color & Art Direction](#5-phase-4--color--art-direction)
6. [Phase 5 — Assets: Photos, Video, Icons, Logos](#6-phase-5--assets-photos-video-icons-logos)
7. [Phase 6 — Page Architecture & Sections](#7-phase-6--page-architecture--sections)
8. [Phase 7 — Motion & Smooth Scroll](#8-phase-7--motion--smooth-scroll)
9. [Phase 8 — 3D Websites (the full manual)](#9-phase-8--3d-websites-the-full-manual)
10. [Phase 9 — Copy, SEO & Local Business](#10-phase-9--copy-seo--local-business)
11. [Phase 10 — Stack & Project Structure](#11-phase-10--stack--project-structure)
12. [Phase 11 — QA: Test Like a Hater](#12-phase-11--qa-test-like-a-hater)
13. [Phase 12 — Deploy & Go Public](#13-phase-12--deploy--go-public)
14. [Phase 13 — Showcase: Scroll Videos & Reels](#14-phase-13--showcase-scroll-videos--reels)
15. [The Master Prompts (copy-paste)](#15-the-master-prompts-copy-paste)
16. [Final Checklists](#16-final-checklists)
17. [Resource Index](#17-resource-index)

---

## 0. HOW TO USE THIS PLAYBOOK

This playbook distills every prompt, correction and lesson from the last round of Gajardo builds — restaurant and bar sites (Il Casotto, California Cook House, Burger's Bro), premium product sites with 3D (the watch chapters, the exploding cheeseburger), brand sites (PECS 23, Side Life), luxury landing pages (Aurea jets, Casale del Silenzio) — plus the house design skills (`gpt-taste`, `high-end-visual-design`, `design-taste-frontend`, `industrial-brutalist-ui`, `minimalist-ui`, `imagegen-frontend-web`, `redesign-existing-projects`).

**Read it in order the first time.** After that, use it like this:

| You are… | Jump to |
|---|---|
| Starting a new client site | §2 → §3 → §4 → §5, then build |
| Adding a 3D hero / product | §9 (all of it — every 3D bug we hit is in there) |
| "The scroll lags" | §8.4 and §9.9 |
| Shipping | §12 → §13 |
| Making the Instagram reel of the site | §14 |
| Briefing Claude in one shot | §15 |

**The one-line philosophy:** *research first, design with intent, build it fast, test it on a real phone, ship it public, film it.*

---

## 1. THE GAJARDO STANDARD (NON-NEGOTIABLES)

These are the rules that every past correction boils down to. If a site breaks one of these, it is not done.

### 1.1 The ten commandments

1. **No template look.** If it looks like it came from a theme marketplace or "an AI made this", start over. Reference first, then design (§3).
2. **No default fonts.** Never Inter / Roboto / Arial / Open Sans / Helvetica as the display face. Never Fraunces or Instrument Serif out of habit. Fonts are *chosen*, with a reason (§4).
3. **One accent color, locked.** Picked once, used everywhere. No AI-purple glow, no rainbow gradients (§5).
4. **Real visuals.** No div-made fake screenshots, no gradient-blob heroes, no hand-drawn SVG "illustrations". Real photos, generated photos, real 3D models or real video (§6).
5. **The hero fits the screen.** Headline ≤ 2 lines on desktop, subtext ≤ 20 words, CTA visible without scrolling — on a phone too.
6. **Motion that feels expensive, scroll that never lags.** GSAP + Lenis, transforms and opacity only, 60 fps on a mid-range Android (§8).
7. **3D must be coherent and bug-free.** If the copy says "we take every piece apart", the 3D must show every piece coming apart. A buggy 3D is worse than no 3D (§9).
8. **No visible seams.** No white lines between sections, no horizontal scroll, no layout jumps, no flashes of unstyled text (§12).
9. **Mobile first, always tested on a real phone viewport.** 390×844 is the reference screen.
10. **It's not delivered until it's public.** Live on Netlify, no password, no team login, SEO verified online, link sent (§13).

### 1.2 The three dials

Before designing, set three dials from 1 to 10 (from `design-taste-frontend`). Write them down — they drive every later decision.

| Dial | 1–3 | 4–6 | 7–10 |
|---|---|---|---|
| **DESIGN_VARIANCE** (how far from convention) | Classic, centered, safe | Asymmetric, editorial | Experimental, broken grid, kinetic type |
| **MOTION_INTENSITY** | Fades only | Scroll reveals, parallax, pinned sections | Scroll-scrubbed 3D, horizontal pans, card stacks |
| **VISUAL_DENSITY** | Airy, luxury, 1 idea per screen | Balanced | Dense, information-rich, menus/catalogs |

**Presets we use:**

| Project type | Variance | Motion | Density |
|---|---|---|---|
| Restaurant / bar / bistrot | 5 | 6 | 5 |
| Burger / street food / streetwear | 7 | 8 | 6 |
| Luxury (jets, villas, watches, agriturismo) | 4 | 6 | 2 |
| Premium product with 3D | 6 | 9 | 3 |
| Shop / e-commerce | 4 | 4 | 7 |
| Brand / agency portfolio | 8 | 8 | 4 |

### 1.3 The Design Read (always output it first)

Before writing any code, write one line:

> **Design Read:** *Roman bar-bistrot, warm evenings and aperitivo crowd → Editorial Split, Terracotta + Slate, Clash Display + Switzer, dials 5/6/5, motion: pinned menu + image scale-on-scroll.*

If the brief is genuinely ambiguous (no idea of the vibe, no logo, no photos), ask **one** question — not ten.

---

## 2. PHASE 1 — BRIEF & DESIGN READ

### 2.1 Client intake checklist

Get these before you start. If the client doesn't have them, you find them (Google Maps, Instagram, TripAdvisor, their existing site).

**Identity**
- [ ] Business name exactly as written on the sign (accents, capitals, "&" vs "e")
- [ ] Logo (SVG ideal; PNG ≥ 1000 px; if only a photo of the sign — redraw it as SVG or ask)
- [ ] Brand colors if they exist (from logo, sign, uniforms, menu)
- [ ] Tone: elegant / friendly / street / family / luxury / ironic

**Content**
- [ ] What they sell / do — the top 3 things people come for
- [ ] Menu / services / price list (photo of the paper menu is fine — transcribe it)
- [ ] Opening hours (per day, including closing day)
- [ ] Address, Google Maps link, phone, WhatsApp, email, Instagram, TikTok, booking platform (TheFork, Quandoo, OpenTable, Calendly…)
- [ ] Real photos: venue, food/product, team, exterior (ask for **originals**, not WhatsApp-compressed copies)
- [ ] Reviews: Google rating + 3–6 real reviews (copy text and first name + initial)
- [ ] Story: year founded, who's behind it, what makes them different

**Goals**
- [ ] Primary action: book a table? call? WhatsApp? buy? visit? request a quote?
- [ ] Languages (IT + EN is the default for anything touristy)
- [ ] Domain (do they own one? → Netlify custom domain, §13)

### 2.2 Research the business itself (5 minutes, always)

- Google Maps listing: photos, rating, review count, "popular times", categories.
- Instagram: their real look, best photos, the colors they already use.
- TripAdvisor / TheFork: what customers praise → that's the headline material.
- Competitors in the same area: what everyone does → do the opposite.

### 2.3 Pick the site type

| Type | Pages | Typical sections |
|---|---|---|
| **One-page local business** (default) | 1 + legal | Hero, story, signature items, menu, gallery, reviews, hours + map, CTA, footer |
| **Premium product / launch** | 1 long scroll | Hero (3D/video), chapters, details, specs, CTA |
| **Multi-page brand** | 4–6 | Home, About, Services/Work, Contact, + menu/shop |
| **Shop** | Catalog + product + cart | Use Shopify or a headless cart, don't hand-roll payments |

---

## 3. PHASE 2 — REFERENCE HUNTING

**Rule: never design from imagination. Collect 6–12 references, deconstruct them, then design something new that takes the best idea from each.** Copying one site is theft; combining twelve is taste.

### 3.1 Where to look

**Award galleries (the top shelf)**
| Site | Best for | How to search |
|---|---|---|
| **Awwwards** — awwwards.com/websites | Award winners, motion, 3D | Filter by category (Restaurant & Hotel, Food & Drink, Fashion, 3D, WebGL) and "Sites of the Day" |
| **The FWA** — thefwa.com | Experimental, WebGL | Browse "FWA of the Day" |
| **CSS Design Awards** — cssdesignawards.com | Clean UI/UX | Filter by industry |
| **Godly** — godly.website | Ultra-curated modern sites with video previews | Tags: restaurant, food, agency, 3D, dark, minimal |
| **SiteInspire** — siteinspire.com | Editorial, clean | Filter by style + type + subject |
| **Lapa Ninja** — lapa.ninja | Landing pages by category | Category: Food, Restaurant, Travel |
| **Land-book** — land-book.com | Landing pages | Search by industry |
| **One Page Love** — onepagelove.com | One-pagers (perfect for local businesses) | Category: Restaurant, Café, Hotel |
| **Minimal Gallery** — minimal.gallery | Minimal, luxury | — |
| **Httpster** — httpster.net | Bold, typographic | — |
| **Hoverstat.es** — hoverstat.es | Experimental interaction | — |
| **Webflow Showcase / Made in Webflow** | Motion-heavy templates to deconstruct | Search "restaurant", "3D", "scroll" |
| **Framer Gallery** — framer.com/gallery | Modern startup and portfolio motion | — |

**Design platforms**
| Site | Best for |
|---|---|
| **Dribbble** | Single-shot UI concepts, color and type ideas (search "restaurant website", "3D product landing") |
| **Behance** | Full case studies incl. branding — great for brand systems |
| **Savee** / **Cosmos** / **Are.na** | Moodboards — art direction, photography mood |
| **Pinterest** | Photography and interior mood (for restaurants: "moody restaurant photography", "italian bistro interior") |
| **Mobbin** | Mobile UI patterns from real apps |

**Motion & 3D specifically**
| Site | Best for |
|---|---|
| **Codrops** — tympanus.net/codrops | Tutorials + demos for every WebGL/scroll effect, with source |
| **GSAP showcase** — gsap.com/showcase | What's possible with ScrollTrigger |
| **Three.js examples** — threejs.org/examples | Every rendering technique, with code |
| **Awwwards → Collections → "3D" / "WebGL"** | Real-world 3D sites |
| **Spline community** — spline.design/community | Ready 3D scenes to learn from |
| **Shadertoy** | Shader backgrounds (mind the perf) |

**Type in the wild**
| Site | Best for |
|---|---|
| **Fonts In Use** — fontsinuse.com | Search a font, see real brands using it — or search an industry to see what fonts fit it |
| **Typewolf** — typewolf.com | Font of the day, pairings, "Sites of the day" with fonts named |

### 3.2 How to search (keyword recipes)

Combine **industry + mood + technique**:
- `restaurant website dark editorial` · `bistrot website scroll animation` · `burger website 3D`
- `luxury watch website WebGL` · `exploded view product website` · `scroll driven 3D product`
- `private jet website` · `villa rental website cinematic` · `streetwear website brutalist`
- On Awwwards also try the competitor of the vertical: "Michelin", "Shake Shack", "Rolex", "NetJets" — big brands set the bar.

### 3.3 Capture references (Claude can do this headless)

When working in a cloud session, screenshot references with Playwright so you can actually look at them:

```js
// scripts/ref-shots.mjs — node scripts/ref-shots.mjs https://site1 https://site2
import { chromium } from 'playwright';
const urls = process.argv.slice(2);
const browser = await chromium.launch();
for (const [i, url] of urls.entries()) {
  for (const vp of [{ w: 1440, h: 900, n: 'desk' }, { w: 390, h: 844, n: 'mob' }]) {
    const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(2500);                       // let intro animations finish
    await page.screenshot({ path: `refs/${i}-${vp.n}-fold.png` });
    await page.screenshot({ path: `refs/${i}-${vp.n}-full.png`, fullPage: true });
    await page.close();
  }
}
await browser.close();
```

(Some sites block headless browsers or need cookies — that's fine, skip them.)

### 3.4 Deconstruct into a Reference Board

For each reference, fill one row. This table *is* the design spec.

| # | Site | What we steal (the idea, not the pixels) | Where it goes |
|---|---|---|---|
| 1 | (award restaurant) | Full-bleed dark hero video with a 2-line serif headline bottom-left | Hero |
| 2 | (agency site) | Menu as a pinned list: dish names scroll, photo crossfades on the right | Menu |
| 3 | (watch brand) | Exploded-view 3D tied to scroll, labels per part | Product chapter |
| 4 | (streetwear) | Huge marquee of the brand name between sections | Section break |
| 5 | (hotel) | Hours + map as a single elegant card, not a form | Info |
| 6 | (Typewolf pick) | Font pairing | Global |

Then write: **"What everyone in this niche does"** (e.g., "every Roman bistrot uses cream + gold + a script logo") → **"What we'll do instead."**

### 3.5 Originality rule

- Never copy layout + colors + fonts from the same site.
- Never reuse a reference's photos, illustrations, 3D models, copy or logo.
- Take *ideas* (a scroll mechanic, a grid rhythm, a type scale) and recombine.

---

## 4. PHASE 3 — TYPOGRAPHY & FONT HUNTING

Typography is 70% of how premium a site feels. Pick fonts with a reason you can say in one sentence.

### 4.1 Where to get fonts (and what the license allows)

| Source | License | Notes |
|---|---|---|
| **Google Fonts** — fonts.google.com | OFL / Apache — free commercial, self-hostable | Huge, but many are overused. Download via `google-webfonts-helper` (gwfh.mranftl.com) to self-host |
| **Fontshare** (Indian Type Foundry) — fontshare.com | Free for commercial use (ITF Free Font License) | **Our go-to.** Satoshi, Clash Display, Cabinet Grotesk, General Sans, Switzer, Gambetta, Zodiak, Erode, Boska, Sentient, Chillax, Tanker, Panchang, Supreme, Bespoke Serif, Ranade, Telma… CSS API available |
| **Velvetyne** — velvetyne.fr | Open source (OFL) | Wild, experimental display faces — great for streetwear/brutalist |
| **Collletttivo** — collletttivo.it | Free/open | Italian collective — bold display faces |
| **Uncut.wtf** — uncut.wtf | Curated free/open-source fonts | Discover contemporary libre fonts |
| **Open Foundry** / **The League of Moveable Type** | OFL | Classics like League Gothic, League Spartan |
| **Pangram Pangram** — pangrampangram.com | **Free to try, paid for commercial** | PP Neue Montreal, PP Editorial New, PP Mori… beautiful but **buy a license** before going live |
| **Displaay, Grilli Type, Klim, Commercial Type, Dinamo, Colophon** | Paid | Premium. Use only if the client pays for the license |
| **Adobe Fonts** | With Creative Cloud | Web projects allowed via kit; needs active subscription |

**License rule:** for client sites use OFL / Fontshare / Google Fonts unless the client buys a license. Never ship a "trial" font.

### 4.2 Banned and rotated

- **Banned as display default:** Inter, Roboto, Arial, Open Sans, Helvetica, Montserrat, Poppins, Lato.
- **Banned as habit serifs:** Fraunces, Instrument Serif (the two "AI serifs").
- **Overused — rotate away:** Playfair Display, Cormorant, Bebas Neue, Space Grotesk. Fine occasionally, never twice in a row.
- **Serif only with a reason** (heritage, luxury, editorial, wine, hotel). "It feels premium" is not a reason.
- **Emphasis inside a headline** = italic or a heavier weight of the *same* family. Never one random serif word inside a sans headline.

### 4.3 Pairing cheat-sheet by vertical

| Vertical | Display | Body | Accent / numbers |
|---|---|---|---|
| Roman bar / bistrot | Clash Display (600) or Gambetta (italic for accents) | Switzer / General Sans | — |
| Fine dining / wine | PP Editorial New *(licensed)* / Zodiak / Erode | Satoshi | — |
| Burger / street food | Tanker / Panchang / Anton / Archivo Black | Satoshi / Archivo | Space Mono for prices |
| Pizzeria / trattoria | Bricolage Grotesque / Chillax | General Sans | — |
| Luxury (jets, villas, watches) | Sentient / Boska / Cormorant Garamond (light, huge, tracked) | Switzer / Geist | Geist Mono for specs |
| Tech / product / 3D | Cabinet Grotesk / Geist / Clash Grotesk | Satoshi / Geist | Geist Mono / JetBrains Mono |
| Streetwear / youth brand | Velvetyne display / Syne / Unbounded / Druk-like condensed | Archivo / Satoshi | Space Mono |
| Agency (Gajardo itself) | Clash Display / Cabinet Grotesk | Satoshi | JetBrains Mono |
| Furniture / interiors | Gambetta / Erode | General Sans | — |

Check pairings in context on **Fonts In Use** and **Typewolf** before committing.

### 4.4 Loading fonts properly (no flashes, no layout shift)

**Fontshare via CSS API (quick):**
```html
<link rel="preconnect" href="https://api.fontshare.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap" rel="stylesheet">
```

**Self-hosted (best for production — faster, GDPR-safe, works offline):**
```css
@font-face {
  font-family: "Clash Display";
  src: url("/fonts/ClashDisplay-Variable.woff2") format("woff2");
  font-weight: 200 700;
  font-display: swap;
}
```
```html
<link rel="preload" href="/fonts/ClashDisplay-Variable.woff2" as="font" type="font/woff2" crossorigin>
```
- Use **woff2** only. Variable fonts when available (1 file, every weight).
- **Preload only the 1–2 fonts above the fold.**
- **Google Fonts in the EU:** self-host. Loading from Google's CDN sends visitor IPs to Google (German court ruling, 2022) — avoid it for Italian clients.
- Subset big fonts: `pyftsubset Font.ttf --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC" --flavor=woff2` (Latin + € + punctuation).
- Add a metric-matched fallback to kill layout shift:
```css
@font-face { font-family: "Clash Fallback"; src: local("Arial"); size-adjust: 104%; ascent-override: 92%; }
:root { --font-display: "Clash Display", "Clash Fallback", system-ui, sans-serif; }
```

### 4.5 The fluid type scale

```css
:root {
  --step--1: clamp(0.83rem, 0.80rem + 0.15vw, 0.94rem);
  --step-0:  clamp(1rem, 0.95rem + 0.25vw, 1.13rem);    /* body */
  --step-1:  clamp(1.25rem, 1.15rem + 0.5vw, 1.6rem);
  --step-2:  clamp(1.6rem, 1.4rem + 1vw, 2.3rem);
  --step-3:  clamp(2.1rem, 1.7rem + 2vw, 3.4rem);       /* h2 */
  --step-4:  clamp(2.8rem, 2rem + 4vw, 5.5rem);          /* hero h1 */
  --step-5:  clamp(3.5rem, 2rem + 8vw, 10rem);           /* marquee / brand wordmark */
}
h1 { font: 600 var(--step-4)/1.02 var(--font-display); letter-spacing: -0.03em; text-wrap: balance; }
h2 { font: 600 var(--step-3)/1.05 var(--font-display); letter-spacing: -0.02em; text-wrap: balance; }
p  { font: 400 var(--step-0)/1.6 var(--font-body); max-width: 62ch; text-wrap: pretty; }
```
- **Hero H1 ≤ 2 lines.** Widen the container (`max-width: 18ch` is too narrow — use `min(100%, 22ch)` to `28ch` depending on the font), lower the size. Never 4–6 line headlines.
- Italic display with descenders (g, j, p, q, y) needs `line-height ≥ 1.1` or the descenders get clipped.
- Tight tracking on big display (−0.02 to −0.04em), loose tracking on tiny uppercase labels (+0.12 to +0.2em).

### 4.6 Font test page

Before committing, render the headline, a paragraph and a price list in 3 candidate pairings side-by-side on desktop and mobile. Screenshot. Pick. Takes 5 minutes, saves the whole site.

---

## 5. PHASE 4 — COLOR & ART DIRECTION

### 5.1 Rules

- **One accent.** Neutrals + a single accent. Saturation < 80%.
- **Lock it.** The CTA in the footer is the same accent as the hero CTA.
- **No pure black `#000`, no pure white `#fff` for big surfaces.** Off-black (`#0c0c0d`, `#111214`), off-white (`#f4f3f0`, `#eeeeec`).
- **No AI-purple / blue neon glow** unless the brand is literally purple.
- **The beige + brass + espresso trap:** it's every "premium" AI site. Banned as default (§5.3 for alternatives).
- **Contrast:** body text ≥ 4.5:1, big headings ≥ 3:1. Check every button label.
- Shadows tinted with the background hue, never black on light.

### 5.2 Extract colors from the brand

1. Logo / sign / menu / Instagram grid → eyedrop 5–8 colors.
2. Keep the 1 most recognisable as the accent, build neutrals around it.
3. Generate tints/shades with **Realtime Colors** (realtimecolors.com), **Coolors**, **Huemint**, **Radix Colors**, **uicolors.app** (Tailwind scale from 1 hex).
4. Verify contrast: **WebAIM contrast checker** or `npx wcag-contrast`.

### 5.3 Palette families to rotate

| Family | Base | Text | Accent | Fits |
|---|---|---|---|---|
| **Cold Luxury** | `#e9eaec` silver | `#121316` | `#6f7782` chrome / smoke | Watches, jets, tech |
| **Forest** | `#0f1a14` deep green | `#efece4` bone | `#d39b3a` amber | Agriturismo, wine, outdoor |
| **Black & Tan** | `#111110` | `#f1ede6` | `#c9a27a` tan | Steakhouse, cocktail bar |
| **Cobalt + Cream** | `#f3f0e8` | `#10131a` | `#1f3fd1` cobalt | Seafood, Mediterranean, modern trattoria |
| **Terracotta + Slate** | `#2b3036` slate | `#f1eee9` | `#c8553d` terracotta | Roman bistrot, pizzeria |
| **Olive + Brick + Paper** | `#ecebe3` | `#1d1f1a` | `#a63d2a` brick, `#6b7046` olive | Trattoria, deli |
| **Mono + Pop** | `#f2f2f0` / `#0e0e0f` | inverse | one of: `#ff4d00` orange, `#00c46a` emerald, `#ff2e88` pink, `#2b59ff` blue | Burgers, streetwear, agency |
| **Night Pool** | `#050a14` | `#e8f1ff` | `#22d3ee` cyan + `#f5c518` gold | Sports, gaming, nightlife |

### 5.4 Tokens (always, from day one)

```css
:root {
  --bg: #111214;  --bg-2: #18191c;  --surface: #1f2024;
  --text: #f1eee9; --text-2: #b9b5ae; --line: rgb(241 238 233 / .12);
  --accent: #c8553d; --accent-ink: #fff7f2;
  --radius: 14px;  --radius-pill: 999px;
  --ease-out: cubic-bezier(.22,1,.36,1);  --ease-io: cubic-bezier(.65,0,.35,1);
  --dur: .7s;
}
```
**Shape lock:** pick one radius system (sharp / soft 12–16px / pill buttons) and keep it.

### 5.5 Texture & depth (the "physical" feel)

- **Film grain:** fixed, `pointer-events:none`, opacity 0.03–0.06 — on a *fixed* layer, never on scrolling content.
```css
body::after { content:""; position:fixed; inset:0; pointer-events:none; z-index:2; opacity:.05;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
```
- **Double-bezel cards** (outer shell with hairline + padding, inner core with its own highlight and a smaller concentric radius).
- **Hairlines** at 8–12% opacity instead of grey 1px borders.
- **Image color grading:** unify photos with a subtle CSS filter or by grading them in batch (`sharp().modulate()`), so a client's random phone photos look like one shoot.

---

## 6. PHASE 5 — ASSETS: PHOTOS, VIDEO, ICONS, LOGOS

### 6.1 Priority order for images

1. **Client's real photos** (originals). Real food and the real venue beat any stock.
2. **AI-generated images** when you have an image tool (Canva generate, Midjourney, Flux, GPT image, Imagen, Ideogram). Generate per section with a consistent style prompt (same lens, light, grade). Never generate fake "real dishes" and present them as the client's actual food without saying so — use AI for mood, textures, backgrounds.
3. **Free stock:** Unsplash, Pexels, Pixabay, Kaboompics, Burst. Search with mood words ("moody", "35mm", "film", "overhead", "low light").
4. **Placeholders while building:** `https://picsum.photos/seed/<section-name>/1600/1000` — always replace before delivery.

**Never:** div-made fake UIs, gradient blobs as hero, broken hotlinked URLs, watermarked images.

### 6.2 Photo processing pipeline

```bash
npm i -D sharp
```
```js
// scripts/images.mjs — resize + AVIF/WebP + JPG fallback
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const SRC = 'assets/raw', OUT = 'public/img', SIZES = [640, 1024, 1600, 2400];
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC).filter(f => /\.(jpe?g|png|heic|webp)$/i.test(f))) {
  const name = path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  for (const w of SIZES) {
    const img = sharp(path.join(SRC, f)).rotate().resize({ width: w, withoutEnlargement: true })
      .modulate({ saturation: 1.05 });                    // gentle unified grade
    await img.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 75 }).toFile(`${OUT}/${name}-${w}.webp`);
    await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}/${name}-${w}.jpg`);
  }
}
```
```html
<picture>
  <source type="image/avif" srcset="/img/sala-640.avif 640w, /img/sala-1024.avif 1024w, /img/sala-1600.avif 1600w" sizes="(max-width: 768px) 100vw, 50vw">
  <source type="image/webp" srcset="/img/sala-640.webp 640w, /img/sala-1024.webp 1024w, /img/sala-1600.webp 1600w" sizes="(max-width: 768px) 100vw, 50vw">
  <img src="/img/sala-1024.jpg" alt="La sala del Casotto al tramonto, tavoli in legno e luci calde" width="1600" height="1067" loading="lazy" decoding="async">
</picture>
```
- Hero image: `loading="eager" fetchpriority="high"`, everything else `lazy`.
- Always `width` + `height` (no layout shift).
- Real `alt` text in the site's language, describing the image.

### 6.3 Video

- Hero background videos: 6–15 s loop, no audio, 1080p max, **H.264 MP4 + WebM**, ≤ 3–4 MB, with a `poster`.
```bash
ffmpeg -i in.mov -t 12 -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart hero.mp4
ffmpeg -i in.mov -t 12 -vf "scale=1920:-2,fps=30" -c:v libvpx-vp9 -crf 36 -b:v 0 -an hero.webm
ffmpeg -i hero.mp4 -frames:v 1 -q:v 3 hero-poster.jpg
# vertical crop for mobile
ffmpeg -i hero.mp4 -vf "crop=ih*9/16:ih,scale=720:-2" -an hero-mobile.mp4
```
```html
<video autoplay muted loop playsinline preload="metadata" poster="/video/hero-poster.jpg">
  <source src="/video/hero.webm" type="video/webm"><source src="/video/hero.mp4" type="video/mp4">
</video>
```
- Free stock video: Pexels Videos, Coverr, Mixkit.

### 6.4 Icons

- **Use:** Phosphor (Light/Regular), Remix Icon (Line), Tabler, Iconoir, HugeIcons, Radix.
- **Don't:** thick default Lucide/FontAwesome/Material, emoji as icons, hand-drawn SVG icons.
- One icon family per site, one stroke weight.
```html
<script src="https://unpkg.com/@phosphor-icons/web@2.1.1"></script>
<i class="ph-light ph-map-pin"></i>
```
(Or better: copy only the SVGs you use inline — zero JS.)

### 6.5 Logos

- Client logo: get the vector. If only raster → trace (Illustrator Image Trace, Inkscape Trace Bitmap, `vtracer`) and clean by hand.
- Partner / "featured in" logos: **Simple Icons** (`https://cdn.simpleicons.org/<slug>/ffffff`). Logo wall = logos only, no captions.
- Favicon set: SVG favicon + 180 px `apple-touch-icon.png` + 512 px for the manifest. Generate with **RealFaviconGenerator**.

### 6.6 Social share image (OG)

1200×630 JPG/PNG with logo + headline + one hero photo. Make it in Canva or render a hidden HTML page with Playwright and screenshot it at 1200×630.

---

## 7. PHASE 6 — PAGE ARCHITECTURE & SECTIONS

### 7.1 The spine: AIDA

1. **Navigation** — floating pill or minimal split nav; ≤ 72 px tall; single line on desktop; full-screen overlay menu on mobile with staggered link reveal.
2. **Attention — Hero.** One message, one primary CTA (+ max 1 secondary), one real visual (photo / video / 3D). Max 4 text elements.
3. **Interest — Story & signature.** What makes them different, signature dishes/products, a bento of 3–5 meaningful tiles.
4. **Desire — Motion chapters.** Pinned sections, horizontal galleries, scrubbed text reveals, 3D chapters, reviews.
5. **Action — CTA & footer.** Massive CTA ("Prenota un tavolo" / "Scrivici su WhatsApp"), hours, map, contacts, socials, legal.

**Spacing:** sections are chapters — `padding-block: clamp(5rem, 12vw, 11rem)`.

### 7.2 Layout rules that keep coming back

- **No three identical cards in a row.** Use an asymmetric bento, a list, a horizontal scroller, or a pinned split.
- **No more than 2 zig-zag (image/text) sections in a row.**
- **Each layout family once per page.** The menu must not look like the services section.
- **Bento = exactly as many cells as content.** `grid-auto-flow: dense`, verify spans interlock — zero empty holes.
- **Eyebrow labels:** max 1 every 3 sections. No "01 / SECTION", no "No. 01", no "V2.0 BETA".
- **One CTA intent, one label.** Don't mix "Prenota", "Riserva", "Book now" for the same action.
- **Buttons on one line**, labels ≤ 3 words, readable contrast.
- **`min-height: 100dvh`**, never `100vh` (iOS address bar jump).
- **Every multi-column block declares its mobile layout.**

### 7.3 Section arsenal (pick, don't repeat)

| Component | Use it for |
|---|---|
| **Cinematic hero** — full-bleed photo/video, dark radial wash, 2-line headline | Restaurants, hotels, luxury |
| **Editorial split hero** — headline left, tall image right, massive negative space | Bistrot, brand |
| **3D hero** — canvas behind/beside the headline | Product, burger, watch (§9) |
| **Inline-image headline** — small pill photos inside the H1 | Agency, food, playful brands |
| **Pinned split** — title pinned left, gallery scrolls right | Story, process |
| **Horizontal pan** — vertical scroll drives a horizontal track | Menu highlights, rooms, projects |
| **Card stack** — cards stack on top of each other while scrolling | Steps, chapters, dishes |
| **Scrubbed text reveal** — words go from 10% to 100% opacity with scroll | Manifesto, "our story" paragraph |
| **Image scale-in** — image grows 0.85→1 entering, darkens leaving | Gallery |
| **Horizontal accordion** — vertical slices expand on hover | Categories, rooms |
| **Infinite marquee** — brand name or keywords, huge type | Section breaks |
| **Menu list** — dish, description, price with dotted leader; hover/tap reveals photo | Restaurants |
| **Reviews** — real quotes, name + initial, star rating, source logo | Everyone |
| **Info card** — hours table + map + address + phone + WhatsApp in one block | Local business |
| **Giant footer CTA** — huge headline, one button, contacts | Everyone |

### 7.4 The local-business template (our most common build)

```
NAV        logo · Menu · Storia · Galleria · Contatti · [Prenota]
HERO       full-bleed photo/video · 2-line headline · "Prenota un tavolo" + "Vedi il menu"
PROOF      Google 4.7 ★ (1,284 recensioni) · TheFork · TripAdvisor — one thin strip
STORY      pinned split: founders photo + 3 short paragraphs scrubbed in
SIGNATURE  asymmetric bento: 1 big dish + 2–3 smaller tiles with real photos
MENU       tabs (Pranzo / Cena / Drink) · list with prices · hover → photo
GALLERY    horizontal pan or masonry, 8–14 photos
REVIEWS    3–6 real reviews, carousel or stacked cards
INFO       hours (today highlighted) · map (static image → click opens Google Maps) · address · tel · WhatsApp
CTA        huge "Ci vediamo stasera?" + Prenota
FOOTER     logo · contacts · socials · P.IVA · privacy/cookie · credit "Site by Gajardo Web Studio"
```

**Local-business details that matter:**
- **Click-to-call** `tel:+39…`, **WhatsApp** `https://wa.me/39XXXXXXXXXX?text=Ciao%2C%20vorrei%20prenotare…`, **maps** link to the exact Google place.
- **Today's hours highlighted** with a tiny bit of JS; show "Aperto ora" / "Chiuso".
- **Map:** don't embed a heavy iframe above the fold. Use a static styled image or lazy-load the iframe on click.
- **Menu as HTML text**, not a PDF or an image (SEO + accessibility + translation).
- **P.IVA in the footer** (required in Italy for businesses).
- **Cookie banner only if you add tracking.** No analytics → no banner needed. If needed: a light one (Iubenda, or Plausible/Umami which are cookieless).
- **Floating WhatsApp/Call button on mobile** after the hero.

### 7.5 Content density

- Cut every paragraph in half, then cut it again.
- Real, specific words: "Carbonara con guanciale di Amatrice", not "Delicious traditional dishes".
- Banned filler: *elevate, seamless, unleash, next-gen, experience the magic, a journey of flavors*.
- Realistic data: "4,7 ★ · 1.284 recensioni", not "5 ★ · 1000+ reviews". Never invent reviews.

---

## 8. PHASE 7 — MOTION & SMOOTH SCROLL

### 8.1 The stack

- **GSAP 3** + **ScrollTrigger** (+ SplitText, Flip — all GSAP plugins are free since 2025).
- **Lenis** for smooth scroll.
- **CSS** for hovers and micro-interactions.
- Optional: **Motion** (motion.dev) if the project is React and the motion is component-level.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js"></script>
```
(With Vite: `npm i gsap lenis` and import. Pin exact versions.)

### 8.2 The canonical setup (Lenis + ScrollTrigger in sync)

```js
gsap.registerPlugin(ScrollTrigger, SplitText);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const lenis = new Lenis({
  duration: 1.1,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  // touch: leave native scrolling on phones — it's smoother than any JS
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// anchor links through Lenis
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href'), { offset: -80 }); }));

// refresh once fonts and images are in (prevents wrong pin positions)
document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
```

### 8.3 Pattern library

**Reveal on enter (the base layer)**
```js
gsap.utils.toArray('[data-reveal]').forEach(el => {
  gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
```

**Headline line-by-line mask reveal**
```js
document.querySelectorAll('[data-split]').forEach(h => {
  const split = SplitText.create(h, { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .08,
    scrollTrigger: { trigger: h, start: 'top 80%', once: true } });
});
```

**Scrubbed word reveal (manifesto paragraph)**
```js
const words = SplitText.create('.manifesto', { type: 'words' }).words;
gsap.fromTo(words, { opacity: .12 }, { opacity: 1, stagger: .05, ease: 'none',
  scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 40%', scrub: true } });
```

**Pinned split (title stays, gallery scrolls)**
```js
ScrollTrigger.create({ trigger: '.story', start: 'top top', end: 'bottom bottom', pin: '.story__title', pinSpacing: false });
```

**Horizontal pan**
```js
const track = document.querySelector('.hpan__track');
gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: '.hpan', pin: true, scrub: 1, end: () => '+=' + (track.scrollWidth - innerWidth), invalidateOnRefresh: true }
});
```

**Card stack**
```js
const cards = gsap.utils.toArray('.stack__card');
cards.forEach((card, i) => {
  if (i === cards.length - 1) return;
  gsap.to(card, { scale: .92, opacity: .4, ease: 'none',
    scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true } });
});
/* CSS: .stack__card { position: sticky; top: 12vh; } */
```

**Image scale in / darken out**
```js
gsap.utils.toArray('.scale-img').forEach(img => {
  gsap.fromTo(img, { scale: .85 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'center center', scrub: true } });
  gsap.to(img, { opacity: .25, ease: 'none', scrollTrigger: { trigger: img, start: 'center 30%', end: 'bottom top', scrub: true } });
});
```

**Marquee (CSS only, zero JS)**
```css
.marquee { overflow: hidden; }
.marquee__inner { display: flex; width: max-content; animation: marquee 30s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }   /* duplicate content once inside */
```

**Magnetic button / hover physics**
```css
.btn { transition: transform .5s var(--ease-out), background-color .3s; }
.btn:active { transform: scale(.97); }
.btn .btn__icon { transition: transform .5s var(--ease-out); }
.btn:hover .btn__icon { transform: translate(3px, -2px) scale(1.06); }
```

**Page intro (only if it's fast)** — a 0.8–1.2 s logo/curtain reveal at most. Never block content for 3 seconds.

### 8.4 "The scroll lags" — the fix list

This was a real complaint ("sembra che lagga lo scroll"). Go through all of these:

1. **Animate only `transform` and `opacity`.** Never `top/left/width/height/margin/filter: blur()` on scroll.
2. **No `backdrop-filter` on large or scrolling elements.** Only on the fixed nav.
3. **No grain/noise on scrolling containers** — fixed overlay only.
4. **Never `window.addEventListener('scroll', …)` doing layout reads.** Use ScrollTrigger / IntersectionObserver.
5. **Lenis + ScrollTrigger synced** exactly as §8.2 (`lagSmoothing(0)`, one RAF loop — don't run Lenis' own `requestAnimationFrame` *and* the GSAP ticker).
6. **`scrub: true` vs `scrub: 1`** — a number adds smoothing (catch-up). Use `scrub: 0.6–1` for heavy scenes.
7. **Huge images:** serve the right size (§6.2). A 6000 px JPG decoding mid-scroll = stutter. Use `decoding="async"`.
8. **`will-change: transform`** only on the few elements actively animating; remove it after.
9. **Too many ScrollTriggers** (> 60–80) → batch with `ScrollTrigger.batch()`.
10. **Videos:** pause offscreen ones.
11. **3D canvas:** see §9.9 — DPR clamp, render on demand, pause offscreen.
12. **Fixed elements with `box-shadow` + blur** → repaint storm. Simplify.
13. **On touch devices**, let the browser scroll natively (Lenis `syncTouch: false`, the default).
14. Test with Chrome DevTools → Performance → CPU 4× slowdown. If it's smooth there, it's smooth on a real phone.

### 8.5 Reduced motion (mandatory)

```js
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => { /* all scroll animations here */ });
mm.add('(prefers-reduced-motion: reduce)', () => { gsap.set('[data-reveal]', { opacity: 1, y: 0 }); });
```
```css
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }
```

### 8.6 Banned motion

- `linear` / default `ease-in-out` on UI transitions (use custom curves).
- Custom mouse cursors.
- Scroll-jacking that changes the scroll *speed* drastically or blocks scrolling.
- Everything bouncing at once. Motion has a hierarchy: one hero moment per section.
- Animations that hide content until JS runs with no fallback (if JS fails, content must still be visible — set initial hidden states from JS, not CSS).

---

## 9. PHASE 8 — 3D WEBSITES (THE FULL MANUAL)

3D is the Gajardo signature. It's also where things break the most. This section contains every lesson from the burger and watch builds.

### 9.1 When to use 3D (and when not)

**Use 3D when:**
- The product has a physical form worth exploring (watch, sneaker, bottle, burger, furniture, car, jewelry, gadget).
- You want an **exploded view** ("look what's inside").
- The brand is about craft/engineering and the 3D tells that story.
- A hero centerpiece that reacts to scroll or cursor.

**Don't use 3D when:**
- The 3D model available is low-quality or cartoonish next to a premium brand. A bad model kills the site — **use photography/video instead**.
- The client needs the site to load instantly on bad 3G (e.g., a menu site visited from the table) — keep 3D optional / below the fold.
- It doesn't say anything. Spinning random blobs = AI slop.

**Coherence rule (learned the hard way):** the copy and the 3D must tell the same story. If a chapter says "we take every piece apart", the 3D must show **all** the pieces separating — not just the bezel. Write the scroll script (§9.6) *before* building, and check each chapter's text against what's on screen.

### 9.2 Choose the tech

| Option | When | Pros | Cons |
|---|---|---|---|
| **`<model-viewer>`** (Google) | Simple product viewer, AR on phones | 1 tag, AR Quick Look/Scene Viewer, very robust | Limited scroll choreography |
| **Three.js (vanilla)** | Our default for scroll-driven 3D in static sites | Full control, small, works with GSAP directly | More code |
| **React Three Fiber + drei** | React/Next projects | Declarative, huge helper library (ScrollControls, Environment, ContactShadows) | Needs React build |
| **Spline** | Quick stylized scenes, designer-made | Visual editor, export to web | Heavy runtime, less control, watermark on free plan |
| **Frame sequence (Apple-style)** | Ultra-realistic product renders | Photoreal, no WebGL bugs, works everywhere | Many images to load; render them in Blender first |
| **Pre-rendered video scrubbed by scroll** | Single camera move | Simple | Video seeking is janky on some browsers — prefer frame sequence |

**Decision rule:** photoreal product + exact camera move → **frame sequence**. Interactive/exploded/real-time → **Three.js**. Just "spin it and AR" → **model-viewer**.

### 9.3 Finding 3D models

Always check the **license** and **polycount** before downloading. Prefer **glTF/GLB**.

| Source | License | Notes |
|---|---|---|
| **Sketchfab** — sketchfab.com | Filter *Downloadable* + license *CC0* or *CC BY* (credit required) | Biggest library. Search "burger photogrammetry", "watch", "sneaker scan". **Photogrammetry/scanned** models look the most realistic for food |
| **Poly Haven** — polyhaven.com | CC0 | Top-quality models, **HDRIs** and PBR textures — use their HDRIs for lighting every scene |
| **Poly Pizza** — poly.pizza | CC0 / CC BY | Low-poly, stylized |
| **Smithsonian 3D** — 3d.si.edu | CC0 (many) | Scanned real objects |
| **Khronos glTF Sample Assets** — github.com/KhronosGroup/glTF-Sample-Assets | Various, mostly CC | Test models (helmet, watch-like, chair) |
| **Kenney** / **Quaternius** | CC0 | Game-style low-poly |
| **Fab** (Epic, ex-Sketchfab store / Quixel) | Free + paid, check license per asset | Megascans: photoreal scans |
| **CGTrader / TurboSquid** (free section + paid) | Royalty-free licenses | Paid models are often worth €10–40 for a client job |
| **BlenderKit** | Free/Pro | Inside Blender |
| **NASA 3D Resources** | Public domain | Space stuff |
| **Archived Microsoft Remix 3D collections** (re-hosted CC0 sets) | CC0 | Where we found the "Exploding Cheeseburger" |

**Search tips:**
- Add *realistic*, *photogrammetry*, *scan*, *PBR*, *game ready*, *low poly* depending on the look.
- For an exploded view you need a model **made of separate meshes** (bun, patty, cheese, lettuce, tomato…; case, bezel, dial, hands, crown, strap). Check the model's scene tree in the Sketchfab 3D viewer's "Model inspector" before downloading.
- If the client is premium and the free model looks cheap → buy one, or commission one, or **switch to photography**.

**No model exists?**
- **AI image-to-3D:** Meshy, Tripo, Rodin (Hyper3D), Hunyuan3D, TRELLIS, Luma. Good for hero objects; check topology and textures; usually needs cleanup in Blender.
- **Photogrammetry of the real product:** Polycam / Kiri Engine / RealityScan on a phone → GLB. Perfect for a real burger or a real watch from the client.
- **Model it** in Blender (simple products: bottles, cans, boxes are 1–2 hours).

### 9.4 Preparing the model (Blender + gltf-transform)

**In Blender (free):**
1. Import (File → Import → glTF / FBX / OBJ).
2. **Apply transforms** (Ctrl+A → All Transforms). Set **origin to geometry** for each part that will move.
3. **Scale:** real-world meters. A watch ≈ 0.04 m; a burger ≈ 0.12 m — then scale in Three.js if needed, but keep proportions sane.
4. **Name every mesh** clearly: `bun_top`, `cheese`, `patty`, `lettuce`, `bun_bottom` / `case`, `bezel`, `dial`, `hand_h`, `hand_m`, `crown`, `strap`. Code will find parts by name.
5. **Separate parts** if they're merged: Edit Mode → select linked (L) → P → Selection.
6. **Center** the model at the world origin, sitting on Y=0 (or centered, depending on the shot).
7. Remove hidden junk (interior faces, extra cameras/lights, unused materials).
8. Check normals (Overlays → Face Orientation: everything blue). Recalculate outside (Shift+N) if red.
9. Materials: Principled BSDF only (that's what exports to glTF PBR). Bake complex node setups to textures.
10. Export **glTF Binary (.glb)**, +Y Up, apply modifiers, include only selected objects, no cameras/lights unless needed.

**Optimize (always):**
```bash
# inspect first: triangles, textures, size
npx @gltf-transform/cli inspect model.glb

# one-shot optimize: dedupe, prune, weld, simplify, meshopt compression, WebP textures, max 2048px
npx @gltf-transform/cli optimize model.glb model.opt.glb \
  --compress meshopt --texture-compress webp --texture-size 2048

# or Draco instead of meshopt
npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp
```
**Targets:** hero model **≤ 3–5 MB**, ≤ 200–300k triangles, textures 2048 max (1024 for small parts).
**Careful:** `optimize` can merge/join meshes — if you need separate named parts for an exploded view, add `--join false` (and `--flatten false` if the hierarchy matters), then verify with `inspect` that all part names survived.

Alternative tool: **gltfpack** (`gltfpack -i model.glb -o model.opt.glb -cc -tc`, `-kn` keeps named nodes).

### 9.5 The Three.js boilerplate (static site, no build)

```html
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
} }
</script>
<canvas id="webgl" aria-hidden="true"></canvas>
<script type="module" src="/js/scene.js"></script>
```

```js
// js/scene.js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';     // newer three: HDRLoader
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas = document.getElementById('webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));            // DPR clamp: critical for perf
renderer.setSize(innerWidth, innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;                  // or the model looks washed/dark
renderer.toneMapping = THREE.ACESFilmicToneMapping;                // or THREE.AgXToneMapping
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.01, 100);
camera.position.set(0, 0.15, 1.2);

// Lighting: environment first (realistic reflections), then 1 key light for shape
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;   // instant, no download
// For a real studio look use a Poly Haven HDRI (1k is enough):
// new RGBELoader().load('/hdr/studio_small_08_1k.hdr', t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = t; });

const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(2, 3, 2);
scene.add(key);

// Loader with both decoders (so any optimized file works)
const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/');
const loader = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);

const parts = {};
let model;
loader.load('/models/burger.opt.glb', gltf => {
  model = gltf.scene;
  // auto-center and normalize size so camera framing is predictable
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
  model.position.sub(center);
  model.scale.setScalar(0.5 / Math.max(size.x, size.y, size.z));
  model.traverse(o => {
    if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.envMapIntensity = 1.0; }
    if (o.name) parts[o.name] = o;
  });
  scene.add(model);
  document.documentElement.classList.add('is-3d-ready');
  buildScrollTimeline();       // §9.6
}, undefined, err => {
  console.error(err);
  document.documentElement.classList.add('is-3d-failed');   // CSS shows the poster image instead
});

// Resize
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
});

// Render loop that sleeps when offscreen / tab hidden
let visible = true;
new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
renderer.setAnimationLoop(() => { if (visible && !document.hidden) renderer.render(scene, camera); });
```

**CSS for a fixed/pinned 3D canvas:**
```css
#webgl { position: fixed; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; z-index: 0; }
.chapters { position: relative; z-index: 1; }
/* fallback if WebGL fails */
.poster-3d { display: none; }
.is-3d-failed #webgl { display: none; }
.is-3d-failed .poster-3d { display: block; }
```

### 9.6 Scroll-driven 3D: the exploded view

**Step 1 — write the scroll script** (this is where coherence is decided):

| Chapter | Copy on screen | 3D state at end of chapter |
|---|---|---|
| 1. Intro | "Il nostro cheeseburger. Strato per strato." | Whole burger, 3/4 view, slow rotation |
| 2. Explode | "Ogni strato ha una storia." | All layers separated vertically, labels appear |
| 3. Pane | "Pane brioche sfornato ogni mattina." | Camera close on top bun, other layers dimmed |
| 4. Carne | "200 g di manzo, macinato al momento." | Close on patty |
| 5. Formaggio | "Cheddar che si scioglie davvero." | Close on cheese |
| 6. Assemble | "Rimettiamolo insieme." | Layers fall back into place, camera back out |
| 7. CTA | "Ordinalo ora" | Burger hero shot, rotation idle |

**Step 2 — store rest positions and define explode offsets by name:**
```js
const LAYERS = ['bun_bottom', 'lettuce', 'patty', 'cheese', 'tomato', 'onion', 'bun_top']; // bottom → top
const rest = {};
function buildScrollTimeline() {
  LAYERS.forEach(n => parts[n] && (rest[n] = parts[n].position.clone()));
  const gap = 0.12;  // in model units after normalization — tune visually

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: { trigger: '.chapters', start: 'top top', end: 'bottom bottom', scrub: 0.8 }
  });

  // Chapter 1 → 2: rotate to 3/4 view and explode
  tl.to(model.rotation, { y: Math.PI * 0.25, duration: 1 }, 0);
  LAYERS.forEach((n, i) => {
    if (!parts[n]) return;
    tl.to(parts[n].position, { y: rest[n].y + (i - (LAYERS.length - 1) / 2) * gap, duration: 1 }, 1);
  });
  tl.to(camera.position, { z: 1.6, y: 0.2, duration: 1 }, 1);

  // Chapters 3–5: close-ups (camera moves, target per layer)
  ['bun_top', 'patty', 'cheese'].forEach((n, k) => {
    const at = 2 + k;
    tl.to(camera.position, { y: () => parts[n].getWorldPosition(new THREE.Vector3()).y + 0.05, z: 0.9, duration: 1 }, at);
  });

  // Chapter 6: reassemble
  LAYERS.forEach(n => parts[n] && tl.to(parts[n].position, { y: rest[n].y, duration: 1 }, 5));
  tl.to(camera.position, { z: 1.2, y: 0.15, duration: 1 }, 5);
}
// keep the camera aimed at the model every frame
gsap.ticker.add(() => camera.lookAt(0, 0, 0));
```

**Step 3 — HTML chapters (each one screen tall), text synced to the timeline:**
```html
<section class="chapters">
  <article class="chapter" data-step="0"><h2 data-split>Il nostro cheeseburger.<br>Strato per strato.</h2></article>
  <article class="chapter" data-step="1"><h2 data-split>Ogni strato ha una storia.</h2></article>
  <!-- … one per row of the scroll script … -->
</section>
```
```css
.chapter { min-height: 100dvh; display: grid; align-items: center; padding-inline: clamp(1rem, 5vw, 6rem); }
.chapter:nth-child(odd)  { justify-items: start; }   /* text left, model right-center */
.chapter:nth-child(even) { justify-items: end; }
```
The timeline duration (units) = number of chapters − 1, so each chapter ≈ one unit of scroll and the text always matches the 3D.

**Step 4 — labels attached to 3D parts** (projected to screen every frame):
```js
const labels = [...document.querySelectorAll('[data-part]')];   // <span class="label3d" data-part="cheese">Cheddar</span>
const v = new THREE.Vector3();
gsap.ticker.add(() => {
  labels.forEach(el => {
    const p = parts[el.dataset.part]; if (!p) return;
    p.getWorldPosition(v).project(camera);
    el.style.transform = `translate(${(v.x * .5 + .5) * innerWidth}px, ${(-v.y * .5 + .5) * innerHeight}px)`;
  });
});
```
Fade labels in only during the "explode" chapters (another tween on the same timeline: `tl.to('.label3d', { autoAlpha: 1 }, 1.5)` and out at 5).

**Watch variant:** the same pattern with parts `strap`, `case`, `bezel`, `dial`, `hand_h`, `hand_m`, `hand_s`, `crown`, `crystal` exploding **along Z (front-back)** instead of Y, the crystal and bezel going forward, case back going backward, crown sliding out on X. Animate the hands to real time in the idle state (`hand_s.rotation.z = -seconds/60 * Math.PI*2`) — instant "wow".

### 9.7 Cursor and idle interaction

```js
const mouse = { x: 0, y: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; });
gsap.ticker.add(() => {
  if (!model) return;
  model.rotation.x += (mouse.y * 0.25 - model.rotation.x) * 0.05;  // eased follow
  // keep rotation.y owned by the scroll timeline; add tilt on a parent group instead if both are needed
});
```
Tip: wrap the model in a `THREE.Group` — scroll animates the group, cursor tilts the inner model. Two systems never fight over the same property.

### 9.8 Making it look real (not "plastic")

- **Environment lighting is everything.** Use a Poly Haven studio HDRI (`studio_small_08`, `brown_photostudio_02`, `photo_studio_loft_hall`) as `scene.environment`. Background can stay CSS.
- **Tone mapping:** ACES Filmic or AgX. Adjust `toneMappingExposure` 0.8–1.3.
- **Color space:** `renderer.outputColorSpace = SRGBColorSpace`; color textures must be sRGB (the GLTFLoader handles it — only matters for textures you load manually: `tex.colorSpace = THREE.SRGBColorSpace`).
- **Contact shadow** under the object (drei `ContactShadows` in R3F, or a baked soft-shadow PNG on a plane — cheap and beautiful).
- **Materials:** metals → `metalness: 1, roughness: 0.2–0.4`; glass/crystal → `MeshPhysicalMaterial({ transmission: 1, roughness: 0.05, thickness: 0.5, ior: 1.5 })` (expensive: one or two objects max); food → roughness 0.5–0.8, a slight `sheen` or `clearcoat` for sauces and buns.
- **Depth of field / bloom** via postprocessing only if perf allows — usually skip on mobile.
- **Background match:** the canvas sits on the page's background color; light the model so it reads on that exact color.

### 9.9 3D performance

- `setPixelRatio(Math.min(devicePixelRatio, 2))` — on low-end phones even `1.5`.
- **Render on demand** when nothing moves (stop the loop when scroll is idle and no idle animation runs).
- **Pause offscreen** (IntersectionObserver, as in §9.5) and on `document.hidden`.
- **One canvas per page.** Multiple WebGL contexts = memory blow-up on iOS.
- Shadows: one shadow-casting light max, `shadow.mapSize` 1024, or bake shadows.
- Compressed GLB (meshopt/draco) + WebP/KTX2 textures.
- **Lazy-load** the 3D when the section approaches (`IntersectionObserver` with `rootMargin: '200%'`) unless it's the hero.
- **Preload** the hero GLB: `<link rel="preload" href="/models/burger.opt.glb" as="fetch" crossorigin>`.
- **Loading state:** a poster image (rendered screenshot of the model) shown until `is-3d-ready`, then crossfade. Never a blank hole or a spinner.
- **Mobile:** simpler camera moves, fewer labels, maybe a lighter model (`-mobile.glb` with 1024 textures).
- Dispose things you remove (`geometry.dispose()`, `material.dispose()`, `texture.dispose()`).

### 9.10 The 3D bug bible (every bug we've hit)

| Symptom | Cause | Fix |
|---|---|---|
| Model is **black** | No lights / no environment | Add `scene.environment` (RoomEnvironment or HDRI) |
| Model looks **washed out / too dark / wrong colors** | Color space / tone mapping | `outputColorSpace = SRGBColorSpace`, ACES/AgX, tune exposure |
| **Nothing visible** | Wrong scale or camera inside the model | Normalize with Box3 (§9.5), check `near/far`, `camera.lookAt` |
| Model **appears then jumps** position | Origin not centered / transforms not applied | Apply transforms in Blender, center with Box3 |
| **Exploded parts fly in wrong directions** | Parts' origins at world 0 or nested transforms | Set origin to geometry per part; animate in parent's local space |
| **Only some parts move** (e.g., only the bezel) | Meshes merged at export/optimize, names lost | Re-export separate meshes, `--join false`, verify with `inspect` |
| **Flickering surfaces** (z-fighting) | Coplanar faces / near-far too wide | Delete duplicate faces, raise `near` (0.01 → 0.05) |
| **Transparent parts render wrong** | Sorting issues | `depthWrite: false` on glass, `renderOrder`, avoid stacked transparency |
| **Jagged edges** | No AA / DPR 1 | `antialias: true`, DPR up to 2 |
| **3D and scroll out of sync** | Timeline built before model loaded, or before fonts/images changed layout | Build timeline in the load callback; `ScrollTrigger.refresh()` after load |
| **Jumps when resizing / rotating phone** | Hard-coded values | Use function-based values + `invalidateOnRefresh: true` |
| **Crash / reload on iPhone** | Too much GPU memory (huge textures, multiple contexts) | Textures ≤ 2048, one canvas, dispose, DPR ≤ 2 |
| **Blank in headless screenshots** | No GPU in CI | Launch Chromium with `--use-angle=swiftshader --enable-unsafe-swiftshader` (§12.3) |
| **Model loads but labels are off** | Projecting before `updateMatrixWorld` or wrong canvas size | Use the renderer's canvas size, update in the same tick after render |
| **White/thin lines between sections** over the canvas | Sub-pixel gaps between sections with different backgrounds, `100vh` rounding, borders | §12.4 — one continuous background, no `border`, overlap by 1px, `100dvh` |
| **Scroll lags with 3D** | DPR too high, render loop always running, shadows, postprocessing | §9.9 |
| **CORS error loading GLB/HDR** | Opened as `file://` or wrong host | Always use a local server (`npx serve`, Vite) |

### 9.11 Frame-sequence alternative (Apple style)

When photorealism matters more than interactivity:
1. Render the camera move in Blender (Cycles) → 120–180 frames, 1920×1080, WebP/AVIF (~60–120 KB each). Mobile: a separate 9:16 or 1080-wide set.
2. Draw frames on a `<canvas>` according to scroll progress:
```js
const canvas = document.querySelector('#seq'), ctx = canvas.getContext('2d');
const N = 150, frames = [];
for (let i = 0; i < N; i++) { const img = new Image(); img.src = `/seq/frame_${String(i).padStart(4,'0')}.webp`; frames.push(img); }
const state = { f: 0 };
const draw = () => { const img = frames[Math.round(state.f)]; if (img.complete) { canvas.width = img.naturalWidth; canvas.height = img.naturalHeight; ctx.drawImage(img, 0, 0); } };
frames[0].onload = draw;
gsap.to(state, { f: N - 1, ease: 'none', snap: 'f', onUpdate: draw,
  scrollTrigger: { trigger: '.seq-section', start: 'top top', end: '+=300%', pin: true, scrub: 0.5 } });
```
3. Preload the first ~20 frames eagerly, the rest progressively.

### 9.12 `<model-viewer>` quick version (AR on phone in 5 lines)

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js"></script>
<model-viewer src="/models/watch.glb" ios-src="/models/watch.usdz" alt="Orologio in acciaio"
  camera-controls auto-rotate shadow-intensity="1" environment-image="neutral" exposure="1"
  ar ar-modes="webxr scene-viewer quick-look" poster="/img/watch-poster.webp" style="width:100%;height:70vh"></model-viewer>
```
(USDZ for iOS: export from Blender 4+ or convert with Reality Converter.)

### 9.13 React Three Fiber version (for React projects)

```jsx
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows, ScrollControls, useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function Burger() {
  const { nodes } = useGLTF('/models/burger.opt.glb');
  const scroll = useScroll(); const group = useRef();
  const order = ['bun_bottom','lettuce','patty','cheese','tomato','bun_top'];
  useFrame(() => {
    const t = scroll.range(0.15, 0.35) - scroll.range(0.75, 0.2);   // explode, then reassemble
    order.forEach((n, i) => { nodes[n].position.y = nodes[n].userData.restY + (i - 2.5) * 0.12 * t; });
    group.current.rotation.y = scroll.offset * Math.PI * 2;
  });
  return <group ref={group}><primitive object={nodes.Scene ?? Object.values(nodes)[0]} /></group>;
}
export default () => (
  <Canvas dpr={[1, 2]} camera={{ fov: 30, position: [0, .15, 1.2] }}>
    <Environment preset="studio" />
    <ScrollControls pages={6} damping={0.2}><Burger /></ScrollControls>
    <ContactShadows position={[0, -0.3, 0]} opacity={0.5} blur={2.5} />
  </Canvas>
);
```
(Store `userData.restY` from each node's initial y on load.)

---

## 10. PHASE 9 — COPY, SEO & LOCAL BUSINESS

### 10.1 Copy rules

- Write like the owner talks, not like a brochure.
- Headlines: concrete, sensory, short. "Carbonara come a casa di nonna. Ma con il guanciale buono." beats "An authentic culinary experience".
- One idea per section.
- Italian first, English second (`/en/` or a language toggle). Translate menus fully — tourists read them.
- Real names, real numbers, real reviews. No "John Doe", no "99.9%", no invented testimonials.

### 10.2 On-page SEO checklist

```html
<html lang="it">
<title>Il Casotto · Bar Bistrot a Roma Monteverde | Aperitivo e Cucina</title>   <!-- ≤ 60 chars -->
<meta name="description" content="Bar bistrot a Monteverde: colazioni, pranzi, aperitivo e cena. Cucina romana e cocktail. Prenota su WhatsApp.">  <!-- ≤ 155 -->
<link rel="canonical" href="https://www.example.it/">
<link rel="alternate" hreflang="it" href="https://www.example.it/">
<link rel="alternate" hreflang="en" href="https://www.example.it/en/">
<meta property="og:type" content="website">
<meta property="og:title" content="Il Casotto · Bar Bistrot Roma">
<meta property="og:description" content="Colazioni, pranzi, aperitivo e cena a Monteverde.">
<meta property="og:image" content="https://www.example.it/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#111214">
```
- One `<h1>` per page, logical `h2`/`h3`.
- `sitemap.xml` + `robots.txt` (`Sitemap: https://…/sitemap.xml`).
- Clean URLs, HTTPS (Netlify does it).
- Menu and info as real text.

### 10.3 Structured data (local business — always)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Il Casotto Bar Bistrot",
  "image": "https://www.example.it/og.jpg",
  "url": "https://www.example.it/",
  "telephone": "+39 06 1234 5678",
  "servesCuisine": ["Romana", "Italiana"],
  "priceRange": "€€",
  "address": { "@type": "PostalAddress", "streetAddress": "Via Esempio 12", "addressLocality": "Roma", "postalCode": "00152", "addressCountry": "IT" },
  "geo": { "@type": "GeoCoordinates", "latitude": 41.873, "longitude": 12.456 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "07:00", "closes": "24:00" }
  ],
  "acceptsReservations": "True",
  "hasMenu": "https://www.example.it/#menu",
  "sameAs": ["https://www.instagram.com/…", "https://www.tripadvisor.it/…"]
}
</script>
```
Use `LocalBusiness`, `BarOrPub`, `CafeOrCoffeeShop`, `Store`, `Hotel`… as fits. Validate with Google's Rich Results Test and validator.schema.org.

### 10.4 After going live

- Link the site from the **Google Business Profile**, Instagram bio, TripAdvisor, TheFork.
- Submit the sitemap in **Google Search Console**.
- Check the live page with `curl -s https://site | grep -i "<title\|description\|ld+json"` — **verify online, not just locally**.

### 10.5 Legal (Italy)

- Footer: business name, address, **P.IVA**.
- Privacy policy (Iubenda or a simple page) if there is any form or tracking.
- Cookie banner only with non-technical cookies (analytics, pixels, embeds that set cookies). Cookieless analytics (Plausible, Umami, Netlify Analytics) avoid it.
- Image/model/font credits where licenses require (CC BY) — a "Credits" line in the footer or a credits page.

---

## 11. PHASE 10 — STACK & PROJECT STRUCTURE

### 11.1 Default stacks

| Project | Stack |
|---|---|
| One-page local business | **Static HTML + CSS + vanilla JS** (+ GSAP/Lenis), optionally Vite for bundling |
| 3D product site | Static + Three.js (import map) or **Vite + Three.js** |
| React app / dashboard / complex UI | **Vite + React + TypeScript (+ Tailwind)**; R3F for 3D |
| Content-heavy multi-page | **Astro** (static, fast, islands) |
| Shop | **Shopify** (theme or headless) |
| Single-file deliverable (send as one HTML) | Inline everything with a build script (fonts/images as base64 only if small) |

### 11.2 Folder structure (static site)

```
site/
├─ index.html
├─ en/index.html
├─ css/
│  ├─ tokens.css        # colors, type scale, radii, easings
│  ├─ base.css          # reset, typography, layout primitives
│  └─ sections.css      # one block per section
├─ js/
│  ├─ main.js           # Lenis + GSAP setup, reveals
│  ├─ scene.js          # three.js (if 3D)
│  └─ hours.js          # "open now", today highlight
├─ fonts/  img/  video/  models/  hdr/
├─ og.jpg  favicon.svg  apple-touch-icon.png  site.webmanifest
├─ robots.txt  sitemap.xml
├─ scripts/             # images.mjs, shots.mjs, record.mjs
├─ assets/raw/          # original photos (not deployed)
├─ netlify.toml
└─ .claude/launch.json  # dev server config so Claude can start it
```

### 11.3 Dev server

```bash
npx serve . -l 5173          # zero-config static
# or
npm create vite@latest site -- --template vanilla && cd site && npm i && npm run dev
```
`.claude/launch.json` (so "start the dev server" just works in Claude sessions):
```json
{ "configurations": [ { "name": "site", "runtimeExecutable": "npx", "runtimeArgs": ["serve", ".", "-l", "5173"], "port": 5173 } ] }
```

### 11.4 netlify.toml

```toml
[build]
  publish = "."          # or "dist" with Vite
  # command = "npm run build"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/models/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/fonts/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## 12. PHASE 11 — QA: TEST LIKE A HATER

### 12.1 The screenshot loop (do it after every big change)

```js
// scripts/shots.mjs — node scripts/shots.mjs http://localhost:5173
import { chromium, devices } from 'playwright';
const url = process.argv[2] ?? 'http://localhost:5173';
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const targets = [
  { name: 'desktop', ctx: { viewport: { width: 1440, height: 900 } } },
  { name: 'laptop',  ctx: { viewport: { width: 1280, height: 720 } } },
  { name: 'iphone',  ctx: devices['iPhone 13'] },
  { name: 'android', ctx: devices['Pixel 7'] },
];
for (const t of targets) {
  const ctx = await browser.newContext(t.ctx); const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `shots/${t.name}-fold.png` });
  // scroll through slowly so ScrollTrigger animations fire, then full page
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(120); }
  await page.screenshot({ path: `shots/${t.name}-full.png`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  console.log(t.name, overflow ? 'HORIZONTAL OVERFLOW!' : 'ok', errors.length ? errors : '');
  await ctx.close();
}
await browser.close();
```
**Look at every screenshot.** Not "probably fine" — open them.

### 12.2 The visual checklist

- [ ] Hero fits in the first screen on iPhone and desktop, CTA visible
- [ ] H1 ≤ 2 lines on desktop, ≤ 4 on phone
- [ ] No horizontal scroll at 360, 390, 414, 768, 1024, 1440
- [ ] No overlapping text / text on busy images without a wash
- [ ] No white lines / seams between sections (§12.4)
- [ ] Every button readable (contrast) and on one line
- [ ] Nav on one line on desktop; mobile menu opens/closes, links work, body scroll locks
- [ ] Images sharp (right `srcset`), none stretched, none missing
- [ ] Fonts loaded (no fallback font in screenshots)
- [ ] 3D loads, looks right, matches the copy in every chapter
- [ ] Animations end in the right final state (nothing stuck at opacity 0)
- [ ] Footer complete: address, P.IVA, socials, credit

### 12.3 Functional checklist

- [ ] `tel:` / `wa.me` / maps / booking links open the right thing
- [ ] Anchor links scroll to the right offset (sticky nav accounted for)
- [ ] Language switch works and keeps the section
- [ ] Hours "open now" logic right for today (test with a fake date)
- [ ] Forms (if any) submit and show success/error states (Netlify Forms: `data-netlify="true"`)
- [ ] No console errors
- [ ] 404 page exists

### 12.4 Killing white lines between sections

The classic: 1px light lines between two dark sections, especially on mobile and at certain zoom levels.
- Don't give sections `border-top/bottom` unless intended.
- Put the page background on `html, body` (same color as sections), so any sub-pixel gap shows the same color.
- Avoid fractional heights (`height: 33.333vh`) on stacked full-bleed sections; use `min-height: 100dvh`.
- Slight overlap: `.section + .section { margin-top: -1px; }`.
- Images: `display: block` (inline images leave a descender gap under them).
- Pinned sections: `pinSpacing` adds a spacer — give the spacer the same background (`.pin-spacer { background: var(--bg); }`).
- Transforms on full-width elements (scale 0.999…) can reveal the background — scale ≥ 1 for full-bleed or clip with `overflow: clip` on the section.
- Use `overflow-x: clip` (not `hidden`) on wrappers — `hidden` breaks `position: sticky`.

### 12.5 Performance

```bash
npx lighthouse http://localhost:5173 --only-categories=performance,accessibility,seo,best-practices \
  --form-factor=mobile --chrome-flags="--headless=new --no-sandbox" --output=html --output-path=./lh.html
```
Targets: **LCP < 2.5 s, CLS < 0.1, INP < 200 ms**. Performance ≥ 85 on mobile (≥ 70 acceptable with heavy 3D, if the 3D isn't the LCP element). Accessibility ≥ 95, SEO 100.

### 12.6 Accessibility basics

- Semantic landmarks: `header`, `nav`, `main`, `section` with headings, `footer`.
- Visible focus states (`:focus-visible` with the accent).
- `alt` on every meaningful image, `alt=""` + `aria-hidden` on decorative ones and the 3D canvas.
- Tap targets ≥ 44×44 px.
- Respect reduced motion (§8.5).

---

## 13. PHASE 12 — DEPLOY & GO PUBLIC

### 13.1 Netlify CLI

```bash
npm i -g netlify-cli        # or use npx netlify-cli
netlify login               # or NETLIFY_AUTH_TOKEN env var in CI/cloud
netlify sites:create --name il-casotto-bar-bistrot    # → il-casotto-bar-bistrot.netlify.app
netlify link                # in an existing folder
netlify deploy --dir=.               # draft preview URL — check it
netlify deploy --dir=. --prod        # production
```
(With a build step: `netlify deploy --build --prod`.)
Git-based alternative: connect the repo in the Netlify UI → every push to `main` deploys.

### 13.2 "Mettilo pubblico" — make sure it's really public

Every time: open the production URL in a **private window / logged-out browser** (or `curl -I`).
- If it asks for a password or Netlify login → **Site configuration → Access & security → Visitor access** (password / team login protection) → disable for production. (Some team plans enable protection by default.)
- Check the deploy is **published** (not just a draft/preview URL with a hash prefix).
- Send the client the clean URL (`https://name.netlify.app` or the custom domain), never a `deploy-preview` link.

```bash
curl -sI https://il-casotto-bar-bistrot.netlify.app | head -1      # expect HTTP/2 200, not 401/302
```

### 13.3 Custom domain

- Netlify → Domain management → Add domain → either point the registrar's DNS (A record to Netlify's load balancer IP + CNAME `www` → `name.netlify.app`) or move nameservers to Netlify DNS.
- HTTPS: automatic (Let's Encrypt) once DNS resolves.
- Redirect `name.netlify.app` → custom domain is automatic once primary domain is set.

### 13.4 Post-deploy verification (online, not local)

- [ ] Public 200 response, no login wall
- [ ] Title, description, OG image correct (test on opengraph.xyz or by pasting the link in WhatsApp)
- [ ] JSON-LD present in the live HTML
- [ ] Fonts, models, videos load (check Network tab — no 404s, correct MIME for `.glb`: `model/gltf-binary`)
- [ ] Lighthouse on the live URL
- [ ] Screenshots of the live URL on phone + desktop

---

## 14. PHASE 13 — SHOWCASE: SCROLL VIDEOS & REELS

Every site becomes content for Gajardo's Instagram/TikTok and the client's.

### 14.1 Smooth scroll recording (frame-perfect, 60 fps)

Screen recorders drop frames; Playwright's built-in video is low fps. Instead, **step the scroll deterministically and capture a screenshot per frame**, then assemble with ffmpeg — equidistant frames = perfectly smooth video.

```js
// scripts/record.mjs — node scripts/record.mjs https://site.netlify.app 1920 1080 50
import { chromium } from 'playwright'; import fs from 'node:fs';
const [url, W = 1920, H = 1080, SECONDS = 50] = process.argv.slice(2);
const FPS = 60, OUT = 'rec'; fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
const page = await browser.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);                                   // intro animation
// disable Lenis smoothing so position = exactly what we set
await page.evaluate(() => { window.lenis?.destroy?.(); document.documentElement.style.scrollBehavior = 'auto'; });
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const total = FPS * SECONDS, hold = FPS * 1.5;                       // 1.5 s still at start and end
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;  // easeInOutCubic
for (let i = 0; i < total; i++) {
  const t = Math.min(1, Math.max(0, (i - hold) / (total - 2 * hold)));
  await page.evaluate(y => { window.scrollTo(0, y); window.ScrollTrigger?.update(); }, ease(t) * max);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.screenshot({ path: `${OUT}/f_${String(i).padStart(5, '0')}.png` });
}
await browser.close();
```
```bash
ffmpeg -framerate 60 -i rec/f_%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart site-scroll-1080p60.mp4
```
- Expose Lenis as `window.lenis` in the site's JS so the recorder can disable it.
- If GSAP scrub tweens lag behind the scroll, wait a few extra frames per step or set `scrub: true` for recording.

### 14.2 Vertical reel (9:16)

Record at a phone viewport (`390×844` with `deviceScaleFactor: 3` → 1170×2532, scale to 1080×1920) or put the desktop recording inside a phone mockup:
```bash
# mobile recording → 1080x1920
ffmpeg -framerate 60 -i rec/f_%05d.png -vf "scale=1080:-2,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=0x0c0c0d" -c:v libx264 -pix_fmt yuv420p -crf 18 reel.mp4
```

### 14.3 Gajardo closing card

Last 2–3 s of every showcase video: Gajardo Web Studio logo animation + "Site by Gajardo Web Studio" + contact. Keep a rendered `gajardo-outro-1080x1920.mp4` and `gajardo-outro-1920x1080.mp4` and concatenate:
```bash
ffmpeg -i site-scroll.mp4 -i gajardo-outro-1920x1080.mp4 -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v]" -map "[v]" -c:v libx264 -crf 18 -pix_fmt yuv420p final.mp4
```
Add music (royalty-free, licensed) in CapCut or with ffmpeg `-i music.mp3 -shortest`.

### 14.4 Portfolio

- Add every site to the Gajardo portfolio: hero screenshot, 10-s loop, 3 bullet points (problem → what we built → result).
- Ask the client for a one-line review once live.

---

## 15. THE MASTER PROMPTS (COPY-PASTE)

### 15.1 New site — full brief for Claude

```
You are the lead designer-developer at Gajardo Web Studio. Build a website for:

CLIENT: <name> — <what they do> — <city/area>
GOAL: <primary action: book / call / WhatsApp / buy>
LANGUAGES: Italian + English
ASSETS: <logo path/link>, <photos folder>, <menu/price list>, <Instagram/Google Maps links>
TONE: <e.g. warm, Roman, ironic, aperitivo crowd>
3D: <none / hero object / exploded product view> — model: <path or "find one">

Follow the Gajardo Playbook (guides/GAJARDO-WEB-PLAYBOOK.md) in order:
1. Research the business online (Maps, Instagram, reviews) and write the Design Read + the three dials.
2. Find 8–12 references (Awwwards, Godly, SiteInspire, One Page Love, Codrops for motion),
   screenshot them, and give me the Reference Board table + "what everyone does / what we do instead".
3. Choose fonts from Fontshare / Google Fonts / Velvetyne (no Inter, Roboto, Fraunces, Instrument Serif),
   justify the pairing, self-host them.
4. Choose a palette family (no beige+brass default), one accent, tokens in CSS.
5. Process real photos (AVIF/WebP/JPG, srcset). No fake UI, no gradient-blob hero.
6. Build the page with AIDA, the section arsenal, no repeated layouts, hero ≤ 2 lines.
7. Motion: GSAP + ScrollTrigger + Lenis, transforms/opacity only, reduced-motion support. Scroll must not lag.
8. If 3D: find/prepare/optimize the model, write the scroll script so copy and 3D match chapter by chapter,
   poster fallback, DPR clamp, pause offscreen.
9. SEO + JSON-LD LocalBusiness + OG image + P.IVA in footer.
10. QA with Playwright screenshots (desktop + iPhone + Android), fix everything, show me the screenshots.
11. Deploy to Netlify production, make sure it is PUBLIC (no password/team login), verify online.
12. Record a 1920x1080 60fps scroll video and a 1080x1920 reel with the Gajardo outro.

Work autonomously. Only ask me if something is truly ambiguous — one question at a time.
```

### 15.2 3D product chapter

```
Add a scroll-driven 3D section for <product>.
- Find a realistic model (Sketchfab CC0/CC-BY photogrammetry, Poly Haven, or AI image-to-3D if none) made of
  separate parts: <list parts>. If only low-quality models exist, tell me and propose photography/frame sequence.
- Optimize with gltf-transform (meshopt, WebP textures, ≤ 4 MB) keeping part names (--join false), verify with inspect.
- Three.js with environment lighting (Poly Haven studio HDRI), ACES tone mapping, sRGB, DPR ≤ 2.
- Write the scroll script table first (chapter → copy → 3D state). Every chapter's text must describe exactly
  what the 3D shows. Exploded view with labels attached to parts.
- Poster image until loaded, fallback if WebGL fails, pause when offscreen, no white lines between sections.
- Test headless with swiftshader, screenshot every chapter on desktop and phone, and show me.
```

### 15.3 Redesign an existing site

```
Redesign <url>. First screenshot the current site (desktop + phone) and list what's wrong against the
Gajardo Standard (§1). Keep the content and brand recognisability, replace everything generic:
fonts, palette, layout families, motion, images. Then follow the playbook from Phase 2.
```

### 15.4 Quick fixes vocabulary (what to say when something's off)

| You see | Say |
|---|---|
| Scroll stutters | "Lo scroll lagga: applica §8.4 e §9.9 e misura con CPU 4x" |
| Lines between sections | "Ci sono linee bianche tra le sezioni: applica §12.4" |
| 3D doesn't match text | "Il 3D non è coerente con il testo: rifai la tabella dello scroll script §9.6" |
| Looks generic | "Sembra un template: rifai references §3 e cambia font e palette" |
| Model looks fake | "Trova un modello più realistico (photogrammetry) o passa a frame sequence §9.11" |
| Not reachable | "Mettilo pubblico: §13.2 e verifica con curl da sloggato" |

---

## 16. FINAL CHECKLISTS

### 16.1 Before starting to code
- [ ] Intake complete (§2.1), business researched (§2.2)
- [ ] Design Read + dials written
- [ ] Reference Board (6–12 refs) + "everyone does / we do"
- [ ] Fonts chosen with reason + license OK
- [ ] Palette family + single accent + tokens
- [ ] Assets collected and processed
- [ ] Section plan (AIDA) with no repeated layout families
- [ ] If 3D: model found, license OK, parts named, scroll script table written

### 16.2 Pre-flight (before every delivery)
- [ ] No banned fonts / palettes / AI tells (§1, §4.2, §5.1, §7.2, §8.6)
- [ ] Hero fits, CTA visible, one CTA label per intent
- [ ] All layouts collapse correctly on mobile; no horizontal scroll
- [ ] No white lines, no stuck animations, no console errors
- [ ] Scroll smooth at CPU 4× slowdown
- [ ] 3D: loads, coherent with copy, fallback works, smooth on phone
- [ ] Reduced motion respected
- [ ] SEO meta + JSON-LD + OG + sitemap + robots
- [ ] Legal footer (P.IVA), credits for CC-BY assets
- [ ] Lighthouse mobile: Perf ≥ 85 (≥ 70 with heavy 3D), A11y ≥ 95, SEO 100

### 16.3 Delivery
- [ ] Netlify production deploy, **public**, verified logged-out
- [ ] Custom domain + HTTPS (if any)
- [ ] Live screenshots desktop + phone sent to client
- [ ] Scroll video 1920×1080 60 fps + reel 1080×1920 with Gajardo outro
- [ ] Google Business Profile / Instagram bio updated with the link
- [ ] Code committed and pushed

---

## 17. RESOURCE INDEX

**Inspiration:** awwwards.com · thefwa.com · cssdesignawards.com · godly.website · siteinspire.com · lapa.ninja · land-book.com · onepagelove.com · minimal.gallery · httpster.net · hoverstat.es · dribbble.com · behance.net · savee.it · cosmos.so · are.na · mobbin.com · framer.com/gallery · webflow.com/made-in-webflow

**Fonts:** fontshare.com · fonts.google.com · gwfh.mranftl.com (Google Fonts self-host helper) · velvetyne.fr · collletttivo.it · uncut.wtf · theleagueofmoveabletype.com · pangrampangram.com (license!) · fontsinuse.com · typewolf.com · fontjoy.com · typescale.com · utopia.fyi (fluid type/space calculator)

**Color:** realtimecolors.com · coolors.co · huemint.com · uicolors.app · radix-ui.com/colors · webaim.org/resources/contrastchecker

**Images & video:** unsplash.com · pexels.com · pixabay.com · kaboompics.com · burst.shopify.com · coverr.co · mixkit.co · picsum.photos (placeholders only) · squoosh.app · sharp (npm)

**Icons & logos:** phosphoricons.com · remixicon.com · tabler.io/icons · iconoir.com · hugeicons.com · simpleicons.org · realfavicongenerator.net

**Motion:** gsap.com (docs + showcase) · lenis.darkroom.engineering · tympanus.net/codrops · motion.dev · easings.net · cubic-bezier.com

**3D:** threejs.org (docs + examples) · threejs-journey.com (best course) · docs.pmnd.rs (R3F + drei) · modelviewer.dev · sketchfab.com · polyhaven.com · poly.pizza · 3d.si.edu · github.com/KhronosGroup/glTF-Sample-Assets · kenney.nl · quaternius.com · fab.com · cgtrader.com · blenderkit.com · gltf-transform.dev · gltf.report (inspect/optimize in browser) · gltf-viewer.donmccurdy.com · meshy.ai · tripo3d.ai · hyper3d.ai · polycam.com · blender.org · spline.design

**SEO & checks:** search.google.com/test/rich-results · validator.schema.org · pagespeed.web.dev · opengraph.xyz · search.google.com/search-console

**Deploy:** netlify.com · docs.netlify.com/cli · Netlify → Site configuration → Access & security → Visitor access

---

*The Gajardo Playbook — made by Gajardo Web Studio. If it's not bold, it's not Gajardo.*
