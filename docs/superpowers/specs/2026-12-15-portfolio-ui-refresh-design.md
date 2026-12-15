# Portfolio UI Refresh — "The Ledger"

| | |
|---|---|
| **Date** | 2026-12-15 |
| **Status** | **Draft for review — not approved.** No application code has been written or changed. |
| **For** | Umesh Gorfad — `umeshgorfad.netlify.app` (repo `gorfadumesh/gorfadumesh`, app in `portfolio/`) |
| **Supersedes** | `2026-06-30-portfolio-redesign-design.md` ("The Developer's Cosmos"). That spec was never built as written — see §1.3. |
| **Companion** | `2026-12-15-portfolio-ui-refresh-reference.html` — a live, working visual reference (tokens, type, components, motion, mobile). **Open it alongside this doc.** |

**View the visual reference**

```bash
cd docs/superpowers/specs
python3 -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/2026-12-15-portfolio-ui-refresh-reference.html
#   add #night to the URL for the dark theme, #day to force light
```
Fonts load from Google Fonts, so you need internet; offline it falls back to system serif/sans/mono.

---

## 0. TL;DR

1. **Where you stand.** Your local copy of the repo is in sync with GitHub (`b3fe8d9`, 2026-07-03) — no clone needed. The live site is a dark, red-accent page with a 3D chrome "UG". It is visually generic (renders entirely in **Arial**), heavy (**2.2 MB, 26 requests**), hides project details behind **hover only**, and has **no accessibility affordances** in source. It surfaces only a fraction of the content you already have in `content.js`.
2. **The idea.** *The Ledger.* You are a Commerce graduate who became an engineer and now builds billing infrastructure. The portfolio should look like **itemised proof**: ledger paper, a double red margin rule, a money column for results, receipts, rubber stamps, a red-pen circle — set in modern editorial type (italic serif + mono + quiet grotesque).
3. **The one memorable moment.** A rubber stamp lands on the page and a receipt prints your impact line by line.
4. **What changes technically.** Drop WebGL from the critical path (core content needs none), self-host three fonts, delete ~1.6 MB of unreferenced files and the unused dependencies, keep Vite + React + Tailwind v4 + GSAP + Netlify. Targets are in §11.
5. **What I need from you** — the decisions in §15 (the first is "go with The Ledger, or pick a different direction"). Facts and metrics in §12 must also be confirmed by you before anything ships.

---

## 1. Where things stand (audit)

### 1.1 Repo and deployment facts (verified)

- Local path: `/Users/vijaygorfad/Desktop/Umesh/gorfadumesh` (a sibling of the `linkedin/` folder, one level up). `git status` clean, `HEAD == origin/master == b3fe8d9` (checked with `git ls-remote`).
- Deploy: root `netlify.toml` → `base = "portfolio"`, `npm install --legacy-peer-deps && npm run build`, publish `dist`, Node 22, SPA redirect `/* → /index.html`.
- The repo holds **three generations** of your site:

| Folder | What it is | Status |
|---|---|---|
| `umeshgorfad/` | Gatsby v1 — About, Skills (percent bars), Portfolio with live demos + source links, Languages, "Love to do", profile photo | Legacy. Not deployed. |
| `portfolio/` | Vite 8 + React 19 + Tailwind 4 + GSAP + R3F. 3 sections: Hero, "Projects & Experience", Footer. | **This is what is live.** |
| `docs/superpowers/` and `.superpowers/` | June 2026 "Cosmos" spec, plan and HTML mockups | Not implemented as designed. |

### 1.2 What the live site is today

Dark `#0a0a0a`, red `#ef4444` accent. Hero: headline "I build products that matter." + glass card (tagline, 4 metrics, Resume/LinkedIn/Email). Work: a 6-row hover list (UnitPay, xR Studio, Webcubic, Assessment, Wolfpack, Nilo). Footer: skill marquee, "Let's build something extraordinary.", contact, and a giant 3D "UG" (Three.js text with matcap materials) that travels with scroll.

### 1.3 Evidence-backed findings

Measured on the live URL (single run in a dev browser, background tab — treat timings as **indicative**; re-measure with Lighthouse) and by reading `portfolio/src`.

| # | Finding | Evidence | Why it matters |
|---|---|---|---|
| 1 | **Everything renders in Arial.** | Computed `font-family` of `body` and `h1` = `Arial, Helvetica, sans-serif`; `document.fonts` loaded = none. `index.html` requests Syne / JetBrains Mono / Outfit; `index.css` never uses them. | The single biggest reason the site feels generic. Also a wasted request. |
| 2 | **2.2 MB over 26 requests.** | JS 324 KB transferred (1,195 KB decoded, one file); CSS 23 KB transferred (150 KB decoded — includes the unused icon font CSS); **21 PNGs = 1,834 KB** (20 matcaps + `background-l.png`). | Slow on mobile data; LinkedIn visitors skew mobile. LCP measured 7.5 s (indicative). |
| 3 | **~1.6 MB of unreferenced template files + dead dependencies.** | Unreferenced in `src/`: `models/dog.drc.glb`, `dog_normals.jpg`, `branches_diffuse/normals.jpeg`. **0 imports** of `@react-three/postprocessing`, `postprocessing`, `three-custom-shader-material`, `shadergradient`, `framer-motion`, `lenis`. `remixicon` CSS is imported but **0** `ri-*` icons used. No `.glsl/.vert/.frag` files exist, so `vite-plugin-glsl` is unused. The four unreferenced files total 1.65 MB on disk (they are deployed but not downloaded by visitors). Separately, all 20 matcap PNGs are downloaded on load though only 7 are used. | Bundle weight, deploy size and maintenance for nothing. |
| 4 | **No accessibility affordances in source.** | `grep` over `src/`: `aria-` 0, `alt=` 0, `focus-visible` 0, `tabIndex` 0, `role=` 0, `prefers-reduced-motion` 0; 1 `<button>`; no `<nav>` landmark. | Fails basic keyboard/screen-reader use and WCAG 2.2 AA. |
| 5 | **Project details are hover-only.** | The 6 `.work-row` elements are non-focusable `div`s; descriptions + tech reveal via a `mouseenter` listener. | Keyboard and **touch** users cannot read the projects at all. |
| 6 | **Low contrast.** | Labels are white at 12–30 % alpha on `#0a0a0a` → **1.3:1 – 2.6:1** (AA needs 4.5:1). | Many captions are effectively invisible. |
| 7 | **Only a fraction of your content is shown.** | `content.js` has 4 roles with bullets, 7 skill groups, education, languages, 4 projects. The UI shows a hero card, six one-line rows and a marquee. No About, no experience bullets, no skills section, no project links. `BackgroundImages.jsx` says "colored placeholder divs. Replace with actual project screenshots later." The profile photo was deleted (`42c8781`). | The strongest material (impact numbers, story) isn't on the page. |
| 8 | **Link previews are empty.** | `index.html` has `og:title/description/type` only — no `og:image`, `og:url`, `twitter:card`, `canonical`, `theme-color`. | A shared link on LinkedIn shows no image card. (LinkedIn is the apparent main channel — inferred from your `linkedin/` automation project; please confirm.) |
| 9 | **Two small bugs.** | (a) Visible gap before the full stop: "matter ." — each word has a right margin, including the "." (b) `h1.innerText` = `"Ibuild\nproductsthat\nmatter."` — words are separated by margin, not text spaces, so screen readers and search snippets read them glued. | Craft + a11y + SEO. Fixed by the markup pattern in App. C. |
| 10 | **Spec drift.** | None of the Cosmos components exist (`src/canvas` has only `Model3D.jsx`). | This doc replaces that spec to prevent two competing sources of truth. |

### 1.4 What is worth keeping

The tagline and positioning ("Commerce grad turned developer…"); the red accent and `U`+red`G` monogram (brand continuity — tone deepened for contrast); the data layer `content.js`; the toolchain (Vite, Tailwind v4, GSAP + ScrollTrigger, Netlify); the metrics; the idea of a monogram object — reborn as the seal.

---

## 2. Goals, audience, success criteria

**Audiences (priority order):** (1) hiring managers and recruiters arriving from LinkedIn, mostly on a phone, giving it ~30 seconds; (2) founders/clients judging whether you understand their business; (3) engineers judging craft.

**Jobs the page must do**
- **In 10 s:** who you are, what you do, one believable proof point.
- **In 60 s:** pick a project or role and see the *outcome*, not just a stack.
- **Always:** résumé, email and LinkedIn within one tap.

**Success criteria (targets to verify, not measured yet)**

| Area | Target |
|---|---|
| Lighthouse (mobile) | Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100 |
| Core Web Vitals (throttled mobile) | LCP ≤ 2.0 s, CLS ≤ 0.02, INP ≤ 200 ms |
| Weight | First load ≤ 450 KB transferred, JS ≤ 120 KB gz, ≤ 12 requests |
| Accessibility | WCAG 2.2 AA; full keyboard use; no hover-only content; `prefers-reduced-motion` honoured |
| Sharing | Link preview (image, title, description) renders in LinkedIn Post Inspector |

**Non-goals (v1):** CMS, blog, backend/contact-form service, i18n, analytics, changing the Netlify pipeline.

---

## 3. Concept — "The Ledger"

**Story.** You moved from Commerce into code, think in ROI, and now build the monetization engine for AI-native companies (Stripe Connect, usage billing). A ledger is the most honest document in business: every line has a figure. The portfolio is your ledger — **itemised proof**.

**Visual DNA** (borrowed from bookkeeping, rendered with flat hairlines — not skeuomorphic textures): ledger-green paper, a **double red margin rule**, a right-hand **money column**, **receipts** with dotted leaders and a torn edge, **rubber stamps**, a **red-pen circle** around one word, a **ticker tape**.

**The memorable thing.** On load a rubber stamp lands and a receipt prints your numbers line by line. Everything else is calm.

### 3.1 Directions considered

| | **A. The Ledger** ★ recommended | **B. Agent Console** | **C. Cosmos 2.0** |
|---|---|---|---|
| Idea | Itemised-proof editorial: paper, ink, stamp | Portfolio as a Claude-Code-style terminal session | Evolve today's dark glass + 3D into the June "journey" |
| Fits your story | **Strong** (Commerce → billing → ROI) | Strong for "agentic", silent on Commerce | Weak — generic "dev portfolio with 3D" |
| Distinctiveness | High | Medium (terminal portfolios are common) | Medium-low |
| Mobile + performance | Excellent (no WebGL needed) | Good | Hardest (WebGL on phones) |
| Accessibility | Easiest (semantic, static-first) | Needs care (fake terminal ≠ real input) | Hardest |
| Effort | Medium | Medium | High — the June attempt did not ship |
| Main risk | Kitsch if over-textured; ledger jargon hurting scanning | Gimmick overshadows substance | Perf/a11y debt returns |

**Mitigations for A's risks:** flat hairlines and one subtle grain (no drop-shadowed fake paper); plain-language nav and CTAs (R2); the mono face and the night theme keep developer credibility; the red is used like a pen, never as a flat fill (R4). Direction **B's best idea is kept** as the *Method* section (how you work with agents). Direction **C's** 3D survives only as an *optional* lazy-loaded seal (§11.4).

---

## 4. Design principles

| | Principle | In practice |
|---|---|---|
| R1 | **Proof over adjectives** | Every claim sits beside a figure; a number is the hero of each card. |
| R2 | **Clarity before flavour** | Ledger vocabulary lives in eyebrows, stamps, captions. Nav and CTAs stay plain: Work, Experience, Method, About, Contact, Say hello. |
| R3 | **Two voices, two faces** | Italic serif = the human/business voice. Mono = the engineering/measurement voice. Never swap. |
| R4 | **One red, used like a pen** | Accent only on: margin rule, pen mark, stamps, focus ring, figures-in-receipt, tiny labels. Never a large flat fill. |
| R5 | **Fast and kind by default** | Core content needs no WebGL or JS-driven layout. Every motion has a static twin. No hover-only information. |

---

## 5. Design tokens

All tokens are implemented and live in the reference HTML (`:root` block). Contrast ratios below were **computed** (WCAG relative luminance), not eyeballed.

### 5.1 Colour

| Token | Day book (default) | Night book | Use | Contrast (day / night) |
|---|---|---|---|---|
| `--paper` | `#EEF0E3` | `#0E100B` | Page | ink on it **16.1 / 16.4:1** |
| `--card` | `#F7F8EF` | `#161911` | Receipt, voucher, swatch surfaces | — |
| `--ink` | `#11140E` | `#ECEFDF` | Text, primary button | 16.1 / 16.4 |
| `--ink-2` | `#4B5043` | `#A7AD99` | Body copy | **7.2 / 8.3** |
| `--ink-3` | `#656A5A` | `#7F8573` | Labels, captions (min size 11.5 px mono caps) | **4.8 / 5.0** |
| `--accent` | `#C03016` | `#FF6340` | Pen, stamp, rule, focus, receipt figures | on paper **4.95 / 6.5**; white on accent 5.7 |
| `--accent-press` | `#9F2610` | `#FF8467` | Pressed/active | — |
| `--pos` | `#136A45` | `#57D6A0` | "Open / live / current" status only | 5.7 / 10.5 |
| `--hl` | `#F3DE4A` | same | Highlighter — rare (≤ 1 per page) | ink on it 13.6 |
| `--rule` / `--rule-2` | ink @ 14 % / 50 % | fg @ 14 % / 50 % | Hairlines / strong lines | rule-2 ≈ 3.4:1 (non-text UI ≥ 3:1) |
| `--faint` | ink @ 6 % | fg @ 5 % | Receipt ruling lines | decorative |

> The first-pass accent `#CF3A1B` measured only 4.26:1 on paper (fails AA for small text), which is why the shipped value is the deeper `#C03016`. Do not lighten it for text use.

**Rules:** text never uses `--ink-3` below 11.5 px or non-caps below 14 px; red is never body text; stamps use `mix-blend-mode: multiply` in day, `normal` in night.

### 5.2 Typography

| Role | Family | Why |
|---|---|---|
| Display + figures | **Instrument Serif** (400, 400 italic) | Condensed editorial serif — the business voice. Italic is the emphasis voice and the figure style. |
| Body + UI text | **Instrument Sans** (variable, 400–700) | Quiet, legible grotesque from the same family system as the serif. |
| Labels + amounts | **IBM Plex Mono** (400/500/600) | Accounting-printout heritage; true tabular figures — the engineering voice. |

All three are open fonts (SIL OFL). Fallback stacks are in the CSS (`"Iowan Old Style","Times New Roman",serif` etc.). *Previous stack (Syne / JetBrains Mono / Outfit) is retired.*

| Style | Spec |
|---|---|
| Display XL (hero H1) | Instrument Serif 400 · `clamp(3.5rem, 9.4vw, 9.6rem)` · lh .9 · ls −0.03em |
| Display L (section H2) | `clamp(2.2rem, 5vw, 4.4rem)` (reference uses up to 4.8rem) · lh .95–.98 · ls −0.025em · `max-width: 16ch` |
| Display M (role / card titles) | `clamp(1.6rem, 3vw, 2.6rem)` · lh 1.05 |
| Figure | Instrument Serif **italic** · `clamp(3.2rem, 8vw, 7rem)` · lh .9 |
| Body L (lede) | Instrument Sans 400 · `clamp(1.08rem, 1.5vw, 1.3rem)` / 1.55 · `--ink-2` · max 40 ch |
| Body / small | 1 rem / 1.65 · .875 rem / 1.55 — never below .875 rem |
| Label | IBM Plex Mono 500 · 11.5–12.5 px · ls .09em · UPPERCASE |
| Amount | IBM Plex Mono 400/500 · `font-variant-numeric: tabular-nums` |

**Loading plan** (see §11.2): self-host via Fontsource, `font-display: swap`, latin subset, preload the two above-the-fold faces (Instrument Serif 400, Instrument Sans), define a metric-adjusted fallback to keep CLS ≈ 0.

### 5.3 Space, shape, depth

- Base unit **4 px**; common steps 4·8·12·16·24·32·48·64·96·144. Section padding `clamp(64px, 10vw, 128px)`.
- Radius **2 px** everywhere structural; **full** only for the theme toggle. No pills, no soft cards.
- Borders: 1 px hairlines (`--rule`), 1 px strong (`--rule-2`), **double rule** (`border-bottom: 3px double`) for totals and footer.
- Elevation: only two — the receipt's `drop-shadow(0 22px 22px var(--shadow))` and voucher hover `0 18px 30px -18px`. No other shadows.
- Texture: one subtle paper grain (`feTurbulence`, 7 % alpha, `multiply`, day theme only).
- Z-index: rule 2 · content 3 · sticky header 40 · grain 60 · skip link 100.

### 5.4 Motion tokens

`--ease: cubic-bezier(.22,1,.36,1)` · `--ease-stamp: cubic-bezier(.2,1.5,.4,1)` (overshoot) · micro 120–200 ms · UI 350–450 ms · reveal 800–950 ms · draw 1100 ms.

### 5.5 Ready-to-paste CSS (Tailwind v4 compatible)

```css
@import "tailwindcss";

:root {
  --paper:#EEF0E3; --card:#F7F8EF; --ink:#11140E; --ink-2:#4B5043; --ink-3:#656A5A;
  --rule:rgba(17,20,14,.14); --rule-2:rgba(17,20,14,.5); --faint:rgba(17,20,14,.06);
  --accent:#C03016; --accent-press:#9F2610; --on-accent:#FFFFFF; --pos:#136A45; --hl:#F3DE4A;
  --shadow:rgba(17,20,14,.22);
  --mx:clamp(14px,4.6vw,72px);   /* x of the double margin rule */
  --pad:clamp(30px,7.4vw,116px); /* content left edge */
  --pad-r:clamp(20px,4.4vw,68px);
  --ease:cubic-bezier(.22,1,.36,1); --ease-stamp:cubic-bezier(.2,1.5,.4,1);
}
[data-theme="night"] {
  --paper:#0E100B; --card:#161911; --ink:#ECEFDF; --ink-2:#A7AD99; --ink-3:#7F8573;
  --rule:rgba(236,239,223,.14); --rule-2:rgba(236,239,223,.5); --faint:rgba(236,239,223,.05);
  --accent:#FF6340; --accent-press:#FF8467; --on-accent:#0E100B; --pos:#57D6A0; --shadow:rgba(0,0,0,.65);
}

/* expose runtime tokens as Tailwind utilities: bg-paper text-ink text-accent font-display … */
@theme inline {
  --color-paper: var(--paper);   --color-card: var(--card);
  --color-ink: var(--ink);       --color-ink-2: var(--ink-2);   --color-ink-3: var(--ink-3);
  --color-accent: var(--accent); --color-pos: var(--pos);
  --font-display: "Instrument Serif","Iowan Old Style","Times New Roman",serif;
  --font-sans: "Instrument Sans",ui-sans-serif,system-ui,sans-serif;
  --font-mono: "IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;
}
```

---

## 6. Layout system

- **Breakpoints:** base 360–390 (design target = 390) · 640 · 900 (ledger columns appear) · 1040 (hero goes two-column) · 1280 (max content width).
- **The ledger frame.** A fixed **double red rule** (two 1 px lines, 5 px apart, 50 % opacity) at `x = var(--mx)`; content starts at `var(--pad)`. On phones the rule sits at 14 px so content keeps ~16 px of air beside it.
- **Section "sheet" pattern** (all sections after the hero): at ≥ 900 px a 200 px **account column** (`ACCT 03` in red mono) + content column; below 900 px they stack. Section header = account label + Display L `h2` (one italic word) + ≤ 58 ch intro.
- **Money column.** Right-aligned mono/serif figures in entries and the receipt — the one place numbers align vertically.
- **Entry grid (≥ 900 px):** `150px | 1.3fr | 1fr | 150px | 28px` = date · particulars · ref/stack · amount · chevron.
- **Vouchers:** `repeat(auto-fit, minmax(min(100%, 300px), 1fr))`, gap `clamp(14px, 2vw, 24px)`.
- **Hero height** is capped (`min(100svh − header, 960px)`) so it doesn't balloon on tall screens.

---

## 7. Information architecture and page spec

One page, eight "accounts". Nav shows five plain labels.

| # | Section | Nav label | Ledger eyebrow | Purpose | Data (`content.js`) | Interaction |
|---|---|---|---|---|---|---|
| 00 | **Cover** | — | Statement of work · No. 0005 | Who/what/proof in 10 s | `personal`, `metrics`, `experience[0]` | Stamp + receipt print, pen circle; ticker |
| 01 | **Proof** | — | Trial balance | Four hero figures | `metrics` | Count-up; hover inverts a cell |
| 02 | **Work** | Work | Vouchers | Outcome-first project cards | `projects` | Hover/focus/tap stamps; optional in-place details |
| 03 | **Experience** | Experience | Journal entries | Roles with impact | `experience` | Native `<details>`; hover nudges title |
| 04 | **Method** | Method | Procedure | How you work with agents | new `method[]` | Static; subtle reveal |
| 05 | **Stack** | — | Chart of accounts | Skills grouped, no bars | `skills` | None |
| 06 | **About** | About | Provenance | Story, education, languages | `about`, `education`, `languages` | Optional portrait |
| 07 | **Contact** | Contact | Closing entry · balance carried forward | One clear next step | `personal` | Seal lands on the name |

Header (sticky, 74 px): `UG` monogram · five links · theme toggle · "Résumé ↗". Mobile: a full-screen sheet menu with large serif links, 44 px targets *(not yet drawn in the reference — the phone frames show only a "Menu +" label)*.

### 7.1 Cover (hero) — desktop

```
┌──────────────────────────────────────────────────────────────────────────┐
│ UG    WORK  EXPERIENCE  METHOD  ABOUT  CONTACT        [☼]  RÉSUMÉ ↗      │ sticky
├║─────────────────────────────────────────────────────────────────────────┤
│║ ● STATEMENT OF WORK · NO. 0005   OPEN TO WORK        ╭─seal─╮            │
│║ I build products                                      ╰──────╯┌────────┐ │
│║ that (matter).     ← red-pen ellipse                          │UNITPAY │ │ receipt,
│║                                                               │ROLE …… │ │ +1.4°,
│║ Commerce grad turned developer. I don't just write            │USERS …… 80,000+
│║ code — I understand the business it serves.                   │      [OPEN TO WORK]
│║ [VIEW SELECTED WORK ↓] [DOWNLOAD RÉSUMÉ ↗]                    └────────┘ │
│║ SURAT · 17:37 IST · AGENTIC FULL-STACK · 5+ YRS                          │
├║─────────────────────────────────────────────────────────────────────────┤
│║ REACT ◆ NEXT.JS ◆ TYPESCRIPT ◆ …          ticker (pauses on hover)      │
```
At < 1040 px: single column; receipt full-width under the status line; seal shrinks to 96 px at the receipt's top-right corner.

### 7.2 Journal entry (Experience)

```
DATE            PARTICULARS                    REF · STACK              AMOUNT
Mar 2025 —      Agentic Full-Stack Developer   [React][NestJS][MCP]       2–3×   [–]
Present         UnitPay · monetization engine                      faster delivery
                → Building a complete monetization engine with agentic workflows…
                → Implementing Stripe Connect for multi-party billing
────────────────────────────────────────────────────────────────────────────────
TOTAL · 5+ YEARS · 4 ROLES                                    80K+ users, one ledger
══════════════════════════════════════════════════════════════════════════════════
```
Built from native `<details>/<summary>`: keyboard (Enter/Space), touch and screen-reader support come free. First entry open by default.

### 7.3 Voucher (project)

```
┌──────────────────────────────────┐
│ VOUCHER 01                EDTECH │
├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤
│ 4h+                    [SHIPPED] │  ← stamp: appears on hover/focus/tap;
│ SAVED PER TUTOR, PER DAY         │    always visible on touch (hover:none)
│ Assessment Automation            │
│ OMR scanning and real-time …     │
│ [Next.js][NestJS][FastAPI]       │
├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤
│ LEAD DEVELOPER       DETAILS ↓   │
└──────────────────────────────────┘
```
No screenshots required (NDA-safe, fast). If you later have public screenshots, they slot in under the figure.

### 7.4 Other sections (brief)

- **Method** — 4 steps in a ruled strip: *Spec → Delegate → Review → Ship*. Copy drawn from your résumé (spec-driven development, Claude Code, MCP, visual regression). This is where "agentic" is shown, not claimed.
- **Stack ("Chart of accounts")** — rows of `code · category · items`, e.g. `1000  AI & Agentic ····· Claude Code · Cursor AI · GitHub Copilot · MCP Protocol · GPT-4 API`. **No percentage bars** (the old site's bars are unverifiable and out of fashion); no levels unless you supply them.
- **About ("Provenance")** — story paragraph (draft in §12.3), optional portrait labelled "Exhibit A", the four "What sets me apart" items from your résumé, education, languages.
- **Contact ("Closing entry")** — oversize name (solid first name, outlined italic surname), the seal stamped on the last letter, buttons: **Say hello** (mailto), LinkedIn, GitHub, Résumé; email/phone/location/local time; colophon.

---

## 8. Components

Everything is implemented in the reference HTML. Names are suggested React components.

| Component | Anatomy / behaviour | States | Accessibility |
|---|---|---|---|
| `SiteHeader` | Monogram, 5 links, `ThemeToggle`, Résumé link; blurred paper bg + hairline; hides nothing on scroll | default, scrolled, menu-open (mobile) | `<header>` + `<nav aria-label>`; skip link; current-section highlight via IntersectionObserver |
| `ThemeToggle` | 44 px circle, sun/moon; circular **View Transition** reveal from the click point (fallback: instant) | day, night | `<button aria-pressed>` with **constant** label "Night book" (don't also change the label) |
| `Button` | 44 px min height, mono caps, 2 px radius. Primary = ink fill; secondary = outline. Hover: accent slides up from the bottom, arrow nudges ↗ | default, hover, focus-visible, active, disabled | Real `<a>`/`<button>`; visible focus ring |
| `Tag` | Mono 11 px, 1 px strong border, 2 px radius | — | Plain text |
| `Stamp` | Mono caps 600, double border (2 px + inset 1 px), −7°, SVG roughness filter (`#rough`). Tones: `accent`=delivered, `pos`=current/open, `ink`=neutral class ("Client work") | rest, landing | Real text (not an image); `aria-label` where meaning isn't obvious |
| `Seal` | SVG: rotating ring text (`UMESH GORFAD · FULL-STACK · SURAT · SINCE 2020 ·`), double circle, italic "UG"; filtered like a stamp | rest, landing (once) | `aria-hidden`, decorative |
| `PenMark` | Hand-drawn ellipse path, `stroke-dasharray:1` draw-in via `pathLength=1`. One word per section at most | pre, drawn | `aria-hidden` |
| `StatementCard` (receipt) | Header (mono caps) + dotted-leader lines + dashed rules + stamp line; torn bottom edge; +1.4° tilt | rows printing, settled | `<article aria-label>`; values are real text |
| `Metric` | Italic-serif figure + mono caption; hover inverts cell | default, hover | Count animation must expose the **final value** to AT (see §10) |
| `EntryRow` | `<details>` grid; chevron = CSS cross that collapses to a dash | closed, open, hover, focus | Native semantics |
| `Voucher` | Header strip · figure · caption · title · summary · tags · footer; stamp reveal | rest, hover/focus-within, stamped | Whole card is not a link; the "Details" control is a button/`<details>` |
| `Ticker` | Mono caps skills, diamond separators, 42 s loop, pauses on hover | running, paused, static | `aria-hidden`; static under reduced motion |
| `ClosingEntry` | Name display, seal, CTAs, double-rule footer | — | Real `<h2>` text (the outlined surname is stroke-only, so keep the stroke ≥ 1.5 px at 16:1 contrast) |

> Known visual nit: outlined italic text (`-webkit-text-stroke`) shows tiny contour overlaps where letters touch ("fad"). Mitigate with `paint-order: stroke fill`, or set that word in solid italic.

**Data additions** (extend `content.js`; sketches, not final):

```js
export const personal = { /* …existing… */,
  availability: { open: true, label: 'Open to work' },   // drives the stamp; you control the truth
}
export const experience = [{ /* …existing… */,
  impact: { figure: '2–3×', caption: 'faster delivery' }, // money column
}]
export const projects = [{
  id: 'assessment', voucher: 1, sector: 'EdTech', title: 'Assessment Automation',
  role: 'Lead developer', figure: { value: '4h+', caption: 'Saved per tutor, per day' },
  summary: 'OMR scanning and real-time grading.', stack: ['Next.js','NestJS','FastAPI'],
  stamp: { label: 'Shipped', tone: 'accent' },
  details: { problem: '', approach: '', result: '' },   // optional; renders in place
  links: { live: null, source: null },                  // render only when present
}]
export const method = [ { n: '01', title: 'Spec', body: '…' }, /* Delegate, Review, Ship */ ]
```

---

## 9. Motion and interaction

**Philosophy.** Three signature moments, then restraint. Under `prefers-reduced-motion` every moment renders in its **final state** (implemented in the reference).

| Moment | Trigger | Effect | Time | Reduced-motion twin |
|---|---|---|---|---|
| **Stamp lands** | Hero load (+1.5 s); footer in view | Seal scale 1.9→1, rotate −30°→−14°, overshoot ease, ink-rough filter | 700 ms | Final pose |
| **Receipt prints** | Hero load (+0.9 s) | Rows reveal top-down, 85 ms stagger (`clip-path: inset` + 8 px drop) | 500 ms/row | All rows visible |
| **Red-pen circle** | Hero load (+0.95 s); max one per section | `stroke-dashoffset 1→0` | 1100 ms | Drawn |
| Hero headline | Load, after `document.fonts.ready` | Words rise from a clip, 75 ms stagger; lede/CTAs fade-up | ~1 s | Static |
| Section header | 12 % in view, `once` | Words rise; rule scales in | 800 ms | Static |
| Metrics | In view | Count-up 0→n, ease-out-quart | 1.4 s | Final value |
| Entries / vouchers | In view, stagger 70 ms | Fade-up 22 px | 800 ms | Static |
| Voucher | hover / focus / tap | Lift −4 px, −0.3°, stamp lands | 450 ms | Stamp shown |
| Theme toggle | click | Circular clip-path reveal from the button | 650 ms | Instant |
| Ticker | always | 42 s linear loop; pause on hover/offscreen | — | Static |

**Rules**
- Native scroll — **no scroll-jacking, no Lenis, no pinned storytelling.**
- Reveals via GSAP ScrollTrigger (already installed) with `once: true`; wrap in `gsap.matchMedia()` so reduced-motion users get no tweens.
- Animate `transform`, `opacity`, `clip-path`, `stroke-dashoffset` only. The SVG roughness filter is allowed on **≤ 6 small elements**, never on large areas.
- Pause the ticker and the seal's slow spin when off-screen; no animation runs while the tab is hidden.
- Cursor stays native. (Optional, fine-pointer only: a small "View ↗" label follows the cursor over vouchers.)

---

## 10. Accessibility spec

- **Landmarks & outline:** `header`, `nav[aria-label]`, `main`, `footer`; exactly one `h1`; `h2` per section; skip link first in tab order.
- **H1 markup (fixes finding 9):** real text spaces between words; no space before the full stop (App. C).
- **Focus:** `:focus-visible` = 2 px `--accent` outline, 3 px offset, on every interactive element. Never `outline: none` without a replacement.
- **Targets:** ≥ 44 × 44 px (WCAG 2.2 AA minimum is 24 px; we exceed it for thumbs).
- **No hover-only content:** entries are `<details>`; vouchers show the stamp on focus/tap and permanently under `@media (hover: none)`.
- **Contrast:** all text pairs in §5.1 ≥ 4.5:1 (7:1 for body).
- **Reduced motion / data-saver:** `@media (prefers-reduced-motion: reduce)` neutralises all animation; optional WebGL also gated on `navigator.connection?.saveData`.
- **Counting numbers:** put the final value in the DOM (`aria-label="80 thousand plus users"` on the figure, visual text `aria-hidden` while animating) so assistive tech never announces intermediate values.
- **Stamps/seal:** stamps are real text; seal is `aria-hidden`.
- **Colour is never the only signal** (status always has text).
- **Language & zoom:** `<html lang="en">`; layout must survive 200 % zoom and 320 px width without horizontal scroll.
- **Print:** `@media print` — white paper, hide nav/ticker/seal/toggle, keep the receipt and entries. (The ledger prints beautifully; a free "résumé-ish" print view.)

---

## 11. Performance and asset plan

### 11.1 Budget

| Metric | Today (measured, indicative) | Target |
|---|---|---|
| Requests (first load) | 26 | ≤ 12 |
| Transferred | 2.2 MB | ≤ 450 KB (incl. fonts) |
| JS (transferred) | 324 KB | ≤ 120 KB |
| PNG images | 21 files / 1.8 MB | 0 on first load |
| Webfonts actually used | none (Arial) | 3 families ≤ 150 KB, 2 preloaded *(size is an estimate — verify)* |
| LCP | 7.5 s (dev browser) | ≤ 2.0 s throttled mobile |
| CLS | 0.005 | ≤ 0.02 |

### 11.2 Fonts

Self-host with Fontsource (verify exact package names at install): `@fontsource/instrument-serif`, `@fontsource-variable/instrument-sans`, `@fontsource/ibm-plex-mono`. Import only the latin subset and the used weights (serif 400 + 400 italic; mono 400 + 500). `font-display: swap`; add a `@font-face` fallback with `size-adjust` / `ascent-override` matched to the serif to hold CLS near zero. Preload the two above-the-fold files.

### 11.3 Remove / add

- **Delete (all verified unreferenced):** `public/models/`, `dog_normals.jpg`, `branches_diffuse.jpeg`, `branches_normals.jpeg`, `public/matcap/`, `public/fonts/helvetiker_bold.typeface.json`, `background-l.png`, `public/icons.svg` (if still unused), `src/canvas/Model3D.jsx`, `src/components/BackgroundImages.jsx`.
- **Uninstall:** `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`, `three-custom-shader-material`, `shadergradient`, `framer-motion`, `lenis`, `remixicon`, `vite-plugin-glsl` (+ remove from `vite.config.js`). Expect a large bundle reduction because Three.js dominates today's 1.2 MB decoded JS — **confirm with a build + bundle visualiser**, don't assume.
- **Keep:** `react`, `react-dom`, `gsap`, `@gsap/react`, `tailwindcss`, `@tailwindcss/vite`, `vite`, `@vitejs/plugin-react`, `oxlint`.
- **Add:** the three Fontsource packages; `public/og.png` (1200×630) and `apple-touch-icon.png`; a `<link rel="icon" href="/favicon.svg">` — `favicon.svg` already exists in `public/` but `index.html` never links it (verified); `public/robots.txt` + `sitemap.xml`.
- **Netlify:** add `public/_headers` with `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`.

### 11.4 Optional WebGL "seal" (phase 5, not v1)

If you want a 3D flourish: lazy `import()` a tiny three.js scene of the seal, only when **all** hold — fine pointer, no reduced motion, no `saveData`, ≥ 4 CPU cores, element in view. Budget ≤ 150 KB gz; the SVG seal is the permanent fallback. The page must be complete and beautiful without it.

---

## 12. Content and copy

### 12.1 Source of truth and tone

`src/data/content.js` stays the single source. Voice: first-person, plain, concrete, numbers with units, no superlatives. Keep your own tagline verbatim.

### 12.2 ⚠️ Facts to confirm before anything ships

These come from `content.js` / your résumé; I have not verified them and some are in the spec only as **placeholders**:

- **Figures:** 80K+ users · 40+ features · −73 % load time · $3M+ daily volume · $2M Series A · 4h+ saved per tutor per day · 2–3× faster delivery · "thousands" of daily users (Wolfpack). Are you comfortable publishing each? Is "helped win a $2M Series A" the accurate framing?
- **Names:** Dun & Bradstreet, UnitPay, xR Studio, Webcubic, JarvioT — any NDA/permission constraints?
- **Stamp labels** (`Shipped`, `Client work`) are placeholders pending what is publicly shareable.
- **Nilo** has no metric in your résumé; the card shows "Live — real-time Firebase sync" until you give a real one.
- **Availability:** the hero says "Open to work" while the résumé shows you currently at UnitPay (Mar 2025 — Present). Say what's true (§15 #6).
- **Languages:** the old site stored 75/80/100 %. If shown as words (professional / fluent / native), confirm the mapping.

### 12.3 Copy deck (drafts for you to edit)

| Slot | Draft |
|---|---|
| Hero H1 | I build products that *matter*. (kept) |
| Hero lede | Commerce grad turned developer. I don't just write code — I understand the business it serves. (kept) |
| Hero CTAs | View selected work · Download résumé |
| Proof header | The numbers, *itemised* |
| Work header | Selected *work* — projects that moved a number |
| Experience header | Five years, four *roles* |
| Method header | How I work with *agents* |
| About draft | I started coding at 20 with a Commerce degree and taught myself, 40+ hours a week, until I could ship for funded startups and Fortune 500 clients. I still read every business problem as a return-on-investment question first and an engineering one second. Today I build billing and monetization infrastructure with Claude Code and MCP tooling — and I've mentored developers who went on to senior roles. |
| Contact header | Let's build something *extraordinary* (kept) · button **Say hello** |
| Optional Easter egg | Footer sign-off in your three languages: Thanks · धन्यवाद · આભાર (from the old site) |

---

## 13. Technical implementation map

**Stack decision:** keep Vite + React 19 + Tailwind v4 + GSAP; Netlify unchanged. No router (anchors), no state library.

```
portfolio/src/
  main.jsx · App.jsx
  index.css                 # tokens (§5.5) + base + print + reduced-motion
  data/content.js           # extended per §8
  components/               # SiteHeader ThemeToggle Button Tag Stamp Seal PenMark Count Ticker Reveal
  sections/                 # Hero Proof Work Experience Method Stack About Contact
  hooks/                    # useTheme useReducedMotion
  libs/gsap.js              # (exists) register ScrollTrigger once
```

- **Theme:** `<html data-theme>`; a tiny inline script in `<head>` (App. D) sets it before first paint to avoid a flash; persisted in `localStorage('theme')`; default follows `prefers-color-scheme`.
- **Head/SEO:** meta block in App. E (OG image, canonical, twitter card, theme-color per scheme). Keep the existing JSON-LD `Person`.
- **Browser support:** evergreen. Progressive enhancement for View Transitions, `color-mix()`, `text-wrap: balance`, `100svh` (all have fallbacks in the reference).
- **QA checklist (before merge):** Lighthouse mobile ×3 runs · axe pass · keyboard-only walkthrough · reduced-motion pass · 360 px and 200 % zoom · iOS Safari + Android Chrome real devices · Firefox/Safari check of the SVG filter and theme transition · print preview · LinkedIn Post Inspector · Netlify deploy preview.

---

## 14. Phased rollout

Work on a branch (`ui-ledger`) using Netlify deploy previews; merge when P0–P4 pass. *Effort figures are rough guesses for one developer working with AI assistance.*

| Phase | Scope | Done when | Rough effort |
|---|---|---|---|
| **P0 Foundations** | Tokens, fonts, theme bootstrap, delete unused assets/deps, head/OG, `_headers` | Build passes; no unused deps; JS and request count visibly down | ~½ day |
| **P1 Shell** | Header, Hero (stamp/receipt/pen), ticker, Contact/closing, Button/Tag/Stamp/Seal/PenMark | Hero + footer match the reference at 390 / 768 / 1512, day + night | ~1½ days |
| **P2 Content** | Proof, Work (vouchers), Experience (entries), Method, Stack, About | All of `content.js` is visible; nothing hover-only | ~2 days |
| **P3 Motion** | Signature moments, reveals, theme transition, reduced-motion twin | Matches §9 table; no layout shift | ~1 day |
| **P4 Polish & QA** | a11y, perf, SEO, print, real-device pass | §2 targets met | ~1 day |
| **P5 Optional** | In-place voucher details or case-study panel; WebGL seal (§11.4) | Only if wanted | — |

---

## 15. Open decisions for you (recommended defaults in bold)

1. **Direction:** **A. The Ledger** / B. Agent Console / C. Cosmos 2.0.
2. **Default theme:** **follow the visitor's system setting, remembered after toggle** / always day / always night.
3. **Keep the red accent?** **Yes** (brand continuity; deeper tone for contrast) / change colour.
4. **Portrait:** **one tasteful portrait in About only** / none / also in hero. (The old site had `profile.jpeg`.)
5. **Screenshots & NDA:** **figure-first vouchers, no screenshots** / add public screenshots where allowed.
6. **Availability wording** (you're currently at UnitPay): **"Open to opportunities"** / "Open to freelance" / "Open to work" / hide the stamp. Controlled by `personal.availability`.
7. **Project depth:** **v1 = in-place "Details" (problem · approach · result) inside each voucher, no new pages** / separate case-study pages later.
8. **Legacy `umeshgorfad/` (Gatsby):** **leave untouched until the refresh ships, then archive on a tag/branch** / delete now.
9. **Languages greeting (Thanks · धन्यवाद · આભાર) in the footer:** **include** / skip.
10. **Contact:** **mailto + LinkedIn + résumé only (no form/backend)** / add a form service.
11. **Analytics:** **none** / privacy-friendly (e.g. Plausible/Netlify).

---

## Appendix A — Reference file map

`2026-12-15-portfolio-ui-refresh-reference.html` sections: hero live comp → 01 principles → 02 colour (day + night, contrast) → 03 type specimens → 04 ledger grid diagram → 05 components (metrics, entries, vouchers, method, controls) → 06 three motion moments with Replay → 07 two mobile frames → 08 closing entry. Theme toggle in the top bar demonstrates the circular view transition.

## Appendix B — Computed contrast (WCAG 2.2)

Day: ink/paper 16.11 · ink-2/paper 7.20 · ink-3/paper 4.84 *(card 5.22)* · accent/paper 4.95 · accent/card 5.34 · paper-on-accent 4.95 · white-on-accent 5.71 · pos/paper 5.73 · ink/highlighter 13.59.
Night: ink/paper 16.38 · ink-2 8.27 · ink-3 5.02 · accent 6.48 (button text on accent 6.48) · pos 10.51.
Current live site for comparison: white @ 12 % / 20 % / 30 % / 40 % on `#0a0a0a` → 1.33 / 1.77 / 2.61 / 3.77; red `#ef4444` 5.26.

## Appendix C — Accessible headline markup

```jsx
<h1 className="display">
  {['I','build','products','that'].map((w, i) => (
    <Fragment key={w}><span className="w"><span style={{'--i': i}}>{w}</span></span>{' '}</Fragment>
  ))}
  <em><span className="w"><span style={{'--i': 4}}>matter</span></span><PenMark /></em>
  <span className="w"><span style={{'--i': 5}}>.</span></span>   {/* no space before the full stop */}
</h1>
```
Result: `h1.innerText === "I build products that matter."`

## Appendix D — Theme bootstrap (put in `<head>`, before CSS)

```html
<script>
  try {
    var t = localStorage.getItem('theme');
    if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
    document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

## Appendix E — Head / share-preview block

```html
<link rel="canonical" href="https://umeshgorfad.netlify.app/">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#EEF0E3" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E100B" media="(prefers-color-scheme: dark)">
<meta property="og:url" content="https://umeshgorfad.netlify.app/">
<meta property="og:image" content="https://umeshgorfad.netlify.app/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Umesh Gorfad — Agentic Full-Stack Developer. I build products that matter.">
<meta name="twitter:card" content="summary_large_image">
```
`og.png` = a 1200×630 render of the hero (receipt + headline). It can be produced from the reference page with headless Chrome — the same way the screenshots for this doc were made.

## Appendix F — Ledger vocabulary ↔ plain labels (R2)

| Flavour (eyebrow/caption only) | Plain label (nav, buttons, headings) |
|---|---|
| Statement of work | Intro |
| Trial balance | Key numbers |
| Vouchers | Selected work |
| Journal entries | Experience |
| Procedure | Method |
| Chart of accounts | Stack |
| Provenance | About |
| Closing entry | Contact |

## Appendix G — Verification log (what is and isn't proven)

**Verified**
- Local repo clean and identical to `origin/master` (`git ls-remote`). Live site structure matches the repo's `portfolio/` build.
- All "Today" metrics in §1.3/§11.1: browser Performance API on the live URL (one run; background tab → timings indicative), plus `grep` over `src/` and `du` on `public/`.
- Contrast ratios: computed with the WCAG relative-luminance formula (script), including the tuned accent.
- Reference page rendered in headless Chrome: 1512 px day and night, 768 px and 390 px (both inside fixed-width iframes so media queries see the true viewport), with the three web fonts actually loading. Static captures forced `prefers-reduced-motion` to show final states.

**Not verified — please treat as open**
- **Interactions** (hover, focus, View Transition toggle, count-up, Replay buttons) were reviewed in code but not exercised in an interactive browser session: the automation browser could not reach `localhost`.
- Safari / Firefox rendering (SVG displacement filter, View Transitions, `color-mix`), real phones, Lighthouse scores, LinkedIn Post Inspector.
- Font file sizes and the bundle-size reduction (estimates until a build is run).
- The accuracy of any résumé figure (see §12.2).
