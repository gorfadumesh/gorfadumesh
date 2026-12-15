# Portfolio "Ledger" Build — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the live Vite/React portfolio UI with "The Ledger" design (spec: `docs/superpowers/specs/2026-12-15-portfolio-ui-refresh-design.md`, visual source of truth: `…-reference.html`), and make the site maximally discoverable by classic search (SEO), answer engines (AEO) and generative/LLM engines (GEO).

**Architecture:** Keep Vite + React 19. Add **build-time prerendering** (`vite build` + `vite build --ssr` + `scripts/prerender.mjs`) so `dist/index.html` already contains all content, per-page metadata and JSON-LD; the client **hydrates** it. All machine-readable outputs (JSON-LD, `llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt`, `_headers`) are generated from `src/data/content.js` so facts never drift. Styling is plain CSS custom properties (ported from the reference), animation is CSS + IntersectionObserver (no GSAP/WebGL).

**Tech Stack:** Vite 8, React 19, Fontsource (Instrument Serif / Instrument Sans / IBM Plex Mono), plain CSS, Node 22 build scripts (no new runtime deps), Netlify.

**Deviations from the spec (deliberate):** (1) GSAP, `@gsap/react` and Tailwind are removed — the reference's hand-written CSS ports 1:1, reveals/count-up are ~60 lines of JS, and it saves ~40 KB gz; (2) the SPA catch-all redirect is removed in favour of a real `404.html` (a catch-all returns HTTP 200 for every junk URL = soft-404s); (3) an FAQ section is added for AEO; (4) the availability stamp is **off by default** (it is a claim only the owner can make) — `personal.availability` flips it on.

**Grounding rule:** every sentence on the page, in JSON-LD and in `llms*.txt` must trace to `content.js` / the résumé PDF / the old site copy. No pronouns for Umesh in third-person text (pronouns were never stated) — repeat the name instead (which also helps entity extraction).

---

## File map

| File | Responsibility |
|---|---|
| `portfolio/index.html` | Template: static head, theme/`js` bootstrap script, `<!--app-head-->`, `#root` containing `<!--app-html-->` |
| `portfolio/src/entry-client.jsx` | `hydrateRoot` if `#root` has content, else `createRoot` (dev) |
| `portfolio/src/entry-server.jsx` | `render()` → HTML string via `renderToString` |
| `portfolio/src/App.jsx` | Composes header + sections + footer |
| `portfolio/src/data/content.js` | Single source of truth (extended: impact, vouchers, method, faq, about, availability) |
| `portfolio/src/seo/site.js` | `SITE` constants (`SITE_URL` from env), title/description |
| `portfolio/src/seo/schema.js` | Pure: `buildJsonLd(content, site, date)` → `@graph` |
| `portfolio/src/seo/llms.js` | Pure: `buildLlmsTxt`, `buildLlmsFull`, `buildRobots`, `buildSitemap` |
| `portfolio/src/styles/*.css` | tokens, base, layout, components, sections, motion, print |
| `portfolio/src/components/*` | SiteHeader, ThemeToggle, Button, Tag, Stamp, Seal, PenMark, Count, Ticker, InkFilter, Reveal |
| `portfolio/src/sections/*` | Hero, Proof, Work, Experience, Method, Stack, About, Faq, Contact |
| `portfolio/src/hooks/*` | `useReveal`, `useTheme`, `useClock` |
| `portfolio/scripts/prerender.mjs` | Post-build: inject HTML/head, write generated files, hash inline script for CSP |
| `portfolio/scripts/verify-build.mjs` | **The acceptance test** for SEO/AEO/GEO outputs (zero deps) |
| `portfolio/public/` | favicon set, `og.png`, portrait (avif/webp/jpg), `_headers`, `404` source, résumé PDF |

---

### Task 1: Branch, clean-up, dependencies

- [ ] `git checkout -b ui-ledger` (local branch only; **no commits without the owner's OK** per global CLAUDE.md).
- [ ] Delete verified-unreferenced assets: `public/{models,matcap,fonts}`, `dog_normals.jpg`, `branches_diffuse.jpeg`, `branches_normals.jpeg`, `background-l.png`, `icons.svg`; `src/{canvas,components/BackgroundImages.jsx,components/NavBar.jsx,libs,sections/*,index.css}` (replaced).
- [ ] `npm uninstall` three, `@react-three/*`, `postprocessing`, `three-custom-shader-material`, `shadergradient`, `framer-motion`, `lenis`, `remixicon`, `gsap`, `@gsap/react`, `tailwindcss`, `@tailwindcss/vite`, `vite-plugin-glsl`.
- [ ] `npm i @fontsource/instrument-serif @fontsource-variable/instrument-sans @fontsource/ibm-plex-mono`.
- [ ] `vite.config.js` → only `react()`.

### Task 2: Acceptance test first (red)

- [ ] Write `scripts/verify-build.mjs`. It must assert, against `dist/`:
  - **SEO:** one `<h1>`; `<title>` 30–65 chars; meta description 110–165 chars; `link[rel=canonical]` = `SITE_URL/`; `og:*` + `twitter:*` complete; `og:image` file exists and is 1200×630; `theme-color`; `lang`; favicon links resolve; no heading level skipped; every `<img>` has `alt`, `width`, `height`; every `href="#x"` has a matching `id`; every local asset referenced exists; no `localhost`; `404.html` exists; no catch-all redirect in `netlify.toml`.
  - **No-JS content:** raw HTML (no JS executed) contains the name, every employer, every project name, every skill group, every FAQ question + answer, and the four metrics.
  - **JSON-LD:** parses; `@graph` has `Person`, `WebSite`, `ProfilePage`, `FAQPage`; `FAQPage` questions equal the visible FAQ text; no `telephone`; `sameAs` URLs equal `content.js`.
  - **AEO/GEO files:** `robots.txt` has `Sitemap:` and `Allow: /` entries for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended; `sitemap.xml` valid + canonical URL; `llms.txt` starts with `# `, has a `>` summary and links that resolve; `llms-full.txt` contains every employer + FAQ.
  - **Perf budget:** total JS gz ≤ 120 KB; first-load transferred (HTML+CSS+JS+preloaded fonts) ≤ 450 KB; no `.png`/`.glb` in `dist/assets`.
- [ ] Run `npm run build && npm run verify` → expect **FAIL** (nothing exists yet).

### Task 3: Prerender pipeline + SEO modules (green for the build-level checks)

- [ ] `src/seo/site.js`, `schema.js`, `llms.js` (pure ESM, importable from Node and React).
- [ ] `entry-client.jsx`, `entry-server.jsx`, `scripts/prerender.mjs`; `package.json` scripts: `build` = `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs`, `verify`, `og`.
- [ ] `netlify.toml`: remove SPA redirect; `public/_headers` generated with CSP (hash of the inline bootstrap script), HSTS-safe headers and immutable caching for `/assets/*`.

### Task 4: Design system (port from reference)

- [ ] `src/styles/tokens.css` (day/night tokens), `base.css`, `layout.css`, `components.css`, `sections.css`, `motion.css`, `print.css` — ported from the reference `<style>` block; add `.js`/`.no-js` gating so **content is visible without JavaScript** and a 5 s fail-safe class (`no-anim`) if hydration never completes.
- [ ] Components listed in the file map. Hydration rules: nothing time- or theme-dependent in the first render (clock and theme via effect / `useSyncExternalStore` with server snapshot); reveal state lives in `data-*` attributes set by IntersectionObserver, never in React-managed `className`.

### Task 5: Sections

- [ ] Hero (stamp, receipt, pen, ticker), Proof (metrics), Work (vouchers + in-place details), Experience (`<details>` entries), Method, Stack ("chart of accounts"), About (portrait, fact sheet, languages, interests), Faq (`<details>`, 7 Q&As), Contact (closing entry + seal).
- [ ] Extend `content.js` only with fields derivable from the résumé; run the grounding rule on every string.

### Task 6: Assets

- [ ] Fonts via Fontsource (latin subsets only) + preload of the two above-the-fold files (injected by prerender from the hashed filenames).
- [ ] Portrait → `public/umesh-gorfad-{480,800}.{avif,webp,jpg}` with intrinsic `width/height`.
- [ ] Favicon set (`favicon.svg`, `favicon.ico`, `icon-192.png`, `apple-touch-icon.png`), `site.webmanifest`, `og.png` (1200×630) rendered from `scripts/og/og.html` with headless Chrome.

### Task 7: Verify (green) and QA

- [ ] `npm run build && npm run verify` → all green.
- [ ] Headless-Chrome QA (scripts kept outside the repo, in the session scratchpad): no console errors / no hydration warnings; screenshots at 390 / 768 / 1512 in day + night + reduced-motion; keyboard path; CSP + headers served as Netlify would; axe-core = 0 violations; Lighthouse mobile ×3 (record real numbers).
- [ ] Independent code review (fresh subagent, given the diff not my conclusions); fix findings.

### Task 8: Wrap-up

- [ ] Update spec §0/§12/Appendix G with what was built, deviations and the verification log.
- [ ] Update the project memory entry.
- [ ] Report to the owner: what is verified, what is not, what they must confirm (facts, availability stamp, photo, hobbies, NDA names), the post-deploy checklist (Search Console / Bing Webmaster, Rich Results Test, LinkedIn Post Inspector, add the site URL to LinkedIn + GitHub profiles) and **ask before any commit or push**.
