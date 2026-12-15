#!/usr/bin/env node
/**
 * Post-build static generation. Runs after:
 *   vite build                                              → dist/ (client bundle + template)
 *   vite build --ssr src/entry-server.jsx --outDir dist-ssr → dist-ssr/entry-server.js
 *
 * It (1) renders <App/> to HTML and injects it with the full <head> (title, OG, JSON-LD, font preloads),
 * (2) emits 404.html, robots.txt, sitemap.xml, llms.txt, llms-full.txt and _headers (CSP with the hash of
 * the inline bootstrap script), then (3) deletes dist-ssr. Everything is derived from content.js.
 */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as content from '../src/data/content.js'
import { SITE } from '../src/seo/site.js'
import { buildJsonLd } from '../src/seo/schema.js'
import { buildHead } from '../src/seo/head.js'
import { buildLlmsTxt, buildLlmsFull, buildRobots, buildSitemap } from '../src/seo/llms.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SSR = path.join(ROOT, 'dist-ssr')
const write = (rel, data) => fs.writeFileSync(path.join(DIST, rel), data, 'utf8')
const fail = (msg) => { console.error(`prerender: ${msg}`); process.exit(1) }

// ---- 1. render the app
const ssrFile = fs.existsSync(SSR) && fs.readdirSync(SSR).find((f) => /^entry-server\.(m?js)$/.test(f))
if (!ssrFile) fail('dist-ssr/entry-server.js not found — run the SSR build first')
const { render, BUILD_DATE } = await import(pathToFileURL(path.join(SSR, ssrFile)).href)
const dateModified = BUILD_DATE || new Date().toISOString().slice(0, 10)
const appHtml = render()

// ---- 2. head: preload the two above-the-fold fonts (hashed names are only known now)
const assets = fs.readdirSync(path.join(DIST, 'assets'))
const pick = (re) => assets.find((f) => re.test(f))
const fontPreloads = [pick(/^unbounded-latin-wght-normal-.+\.woff2$/), pick(/^outfit-latin-wght-normal-.+\.woff2$/)]
if (fontPreloads.some((f) => !f)) fail('could not find the Unbounded / Outfit latin woff2 files in dist/assets')
const head = buildHead({ jsonLd: buildJsonLd(content, dateModified), fontPreloads: fontPreloads.map((f) => `/assets/${f}`) })

// ---- 3. inject into the built template
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) fail('placeholders missing from dist/index.html')
write('index.html', template.replace('<!--app-head-->', head).replace('<!--app-html-->', appHtml))

// ---- 4. 404.html (static, no hydration; real HTTP 404 on Netlify)
const notFoundBody = `<main id="main" class="nf w">
      <p class="kicker">Error 404</p>
      <h1>Nothing here <span class="hl">yet</span>.</h1>
      <p class="lede">That page doesn't exist. The portfolio lives on one page.</p>
      <p class="cta"><a class="btn btn--pink" href="/">Back to the portfolio</a></p>
    </main>`
const notFoundHead = `<title>Page not found · ${SITE.name}</title>
    <meta name="robots" content="noindex">
    <meta name="color-scheme" content="light">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">`
write(
  '404.html',
  template
    .replace('<!--app-head-->', notFoundHead)
    .replace('<!--app-html-->', notFoundBody)
    .replace(/<script type="module"[^>]*><\/script>/g, '')
    .replace(/<link rel="modulepreload"[^>]*>/g, ''),
)

// ---- 5. crawler / LLM files
write('robots.txt', buildRobots())
write('sitemap.xml', buildSitemap(dateModified))
write('llms.txt', buildLlmsTxt(content))
write('llms-full.txt', buildLlmsFull(content, dateModified))

// ---- 6. headers: CSP pinned to the exact inline bootstrap script, plus caching
const inline = template.match(/<script>([\s\S]*?)<\/script>/)?.[1]
if (!inline) fail('inline bootstrap script not found')
const hash = crypto.createHash('sha256').update(inline).digest('base64')
const csp = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${hash}'`,
  "style-src 'self' 'unsafe-inline'", // inline style attributes (stagger variables) in the prerendered HTML
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')
const IMMUTABLE = 'public, max-age=31536000, immutable'
const DAY = 'public, max-age=86400'
write(
  '_headers',
  `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: ${IMMUTABLE}

/*.avif
  Cache-Control: ${DAY}
/*.webp
  Cache-Control: ${DAY}
/*.jpg
  Cache-Control: ${DAY}
/*.png
  Cache-Control: ${DAY}
/favicon.svg
  Cache-Control: ${DAY}
/favicon.ico
  Cache-Control: ${DAY}

/llms.txt
  Content-Type: text/plain; charset=utf-8
/llms-full.txt
  Content-Type: text/plain; charset=utf-8
/robots.txt
  Content-Type: text/plain; charset=utf-8
`,
)

fs.rmSync(SSR, { recursive: true, force: true })
console.log(`prerender: ok — ${(Buffer.byteLength(appHtml) / 1024).toFixed(1)} KB of HTML rendered, ${fontPreloads.length} fonts preloaded, CSP hash ${hash.slice(0, 10)}…`)
