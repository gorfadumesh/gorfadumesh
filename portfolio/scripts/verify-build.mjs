#!/usr/bin/env node
/**
 * Acceptance test for the built site (dist/). Zero dependencies.
 *
 *   npm run build && npm run verify
 *
 * Covers: SEO (head, headings, links, assets), no-JS content, JSON-LD, AEO (FAQ parity),
 * GEO (robots/AI crawlers, llms.txt, llms-full.txt, sitemap) and the performance budget.
 * Exit code 1 if any check fails.
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import * as content from '../src/data/content.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SITE_URL = (process.env.SITE_URL || (process.env.NETLIFY === 'true' && process.env.URL) || 'https://umeshgorfad.netlify.app').replace(/\/$/, '')

let passed = 0
const failures = []
const check = (name, ok, detail = '') => {
  if (ok) { passed++; return }
  failures.push(`${name}${detail ? ` — ${detail}` : ''}`)
}
const read = (rel) => (fs.existsSync(path.join(DIST, rel)) ? fs.readFileSync(path.join(DIST, rel), 'utf8') : null)
const gz = (buf) => zlib.gzipSync(buf, { level: 9 }).length

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ')
const textOf = (html) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const normalize = (s) => decode(s).replace(/\s+/g, ' ').trim()

const html = read('index.html')
check('dist/index.html exists (run `npm run build` first)', !!html)
if (!html) finish()

// ---------------------------------------------------------------- head helpers
const metaContent = (key) => {
  const re = new RegExp(`<meta\\s+[^>]*?(?:name|property)="${key}"[^>]*>`, 'i')
  const tag = html.match(re)?.[0]
  return tag ? decode(tag.match(/content="([^"]*)"/i)?.[1] ?? '') : null
}
const linkHref = (rel) => {
  const tag = html.match(new RegExp(`<link\\s+[^>]*?rel="${rel}"[^>]*>`, 'i'))?.[0]
  return tag ? tag.match(/href="([^"]*)"/i)?.[1] : null
}

// ---------------------------------------------------------------- SEO: head
const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '')
check('title present, 30–65 chars', title.length >= 30 && title.length <= 65, `"${title}" (${title.length})`)
check('title contains the name', title.includes(content.personal.name))
const desc = metaContent('description') ?? ''
check('meta description 110–165 chars', desc.length >= 110 && desc.length <= 165, `${desc.length} chars`)
check('<html lang="en">', /<html[^>]*\slang="en"/i.test(html))
check('canonical = SITE_URL/', linkHref('canonical') === `${SITE_URL}/`, String(linkHref('canonical')))
check('meta viewport', !!metaContent('viewport'))
check('meta robots not noindex', !/noindex/i.test(metaContent('robots') ?? ''))
check('theme-color meta', (html.match(/<meta\s+name="theme-color"/gi) ?? []).length >= 1)
for (const k of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image', 'og:image:alt', 'og:site_name', 'og:locale', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
  check(`meta ${k}`, !!metaContent(k))
}
check('og:url = SITE_URL/', metaContent('og:url') === `${SITE_URL}/`)
check('twitter:card = summary_large_image', metaContent('twitter:card') === 'summary_large_image')
const ogImage = metaContent('og:image') ?? ''
check('og:image is absolute https URL on SITE_URL', ogImage.startsWith(`${SITE_URL}/`), ogImage)
const ogPath = path.join(DIST, ogImage.replace(SITE_URL, ''))
if (fs.existsSync(ogPath)) {
  const b = fs.readFileSync(ogPath)
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20)
  check('og image is 1200×630 PNG', b.slice(1, 4).toString() === 'PNG' && w === 1200 && h === 630, `${w}×${h}`)
} else check('og image file exists in dist', false, ogPath)
check('favicon links (svg + ico + apple-touch)', !!linkHref('icon') && !!linkHref('apple-touch-icon') && /rel="icon"[^>]*\.ico|\.ico[^>]*rel="icon"/i.test(html))
check('web manifest linked', !!linkHref('manifest'))
check('404.html exists', !!read('404.html'))
const toml = fs.readFileSync(path.resolve(ROOT, '..', 'netlify.toml'), 'utf8')
check('netlify.toml has no catch-all redirect to /index.html (soft-404)', !/from\s*=\s*"\/\*"/.test(toml))
check('no localhost references', !/localhost|127\.0\.0\.1/.test(html))

// ---------------------------------------------------------------- SEO: document structure
const h1s = html.match(/<h1[\s>]/g) ?? []
check('exactly one <h1>', h1s.length === 1, `${h1s.length}`)
const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
let skipped = null
for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { skipped = `h${levels[i - 1]}→h${levels[i]}`; break }
check('no skipped heading levels', !skipped, skipped ?? '')
for (const lm of ['<header', '<nav', '<main', '<footer']) check(`landmark ${lm}>`, html.includes(lm))
check('skip link present', /href="#main"/.test(html) && /id="main"/.test(html))
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
const badAnchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((id) => !ids.has(id))
check('every #anchor resolves to an id', badAnchors.length === 0, badAnchors.join(', '))
const dupIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id, i, a) => a.indexOf(id) !== i)
check('no duplicate ids', dupIds.length === 0, [...new Set(dupIds)].join(', '))
const imgs = html.match(/<img\b[^>]*>/g) ?? []
check('every <img> has alt + width + height', imgs.every((t) => /\salt="/.test(t) && /\swidth="\d+"/.test(t) && /\sheight="\d+"/.test(t)), `${imgs.length} imgs`)
check('portrait image present', imgs.some((t) => /portrait|umesh-gorfad/.test(t)))
const refs = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)].map((m) => m[1]).filter((p) => !p.startsWith('//'))
const missing = [...new Set(refs)].filter((p) => p !== '/' && !fs.existsSync(path.join(DIST, p)))
check('every local asset referenced exists in dist', missing.length === 0, missing.join(', '))
check('external links have rel=noopener', [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].every((m) => /rel="[^"]*noopener/.test(m[0])))

// ---------------------------------------------------------------- content without JavaScript
const text = textOf(html)
const must = (label, needle) => check(`no-JS HTML contains ${label}`, text.includes(needle), needle)
must('the name', content.personal.name)
must('the tagline', content.personal.tagline.replace(/\s+/g, ' ').slice(0, 40))
for (const e of content.experience) { must(`employer ${e.company}`, e.company); must(`role ${e.role}`, e.role); e.bullets.slice(0, 1).forEach((b) => must('a bullet', b.slice(0, 40))) }
for (const p of content.projects) must(`project ${p.name}`, p.name.split(' — ')[0])
for (const g of Object.keys(content.skills)) must(`skill group ${g}`, g)
for (const m of content.metrics) must(`metric label ${m.label}`, m.label)
must('education', content.education.degree)
for (const l of content.languages) must(`language ${l.name}`, l.name)
check('email + LinkedIn + GitHub + résumé links present', [content.personal.linkedin, content.personal.github, `mailto:${content.personal.email}`, content.personal.resumeUrl].every((u) => html.includes(u)))
check('résumé PDF exists in dist', !!read(content.personal.resumeUrl.replace(/^\//, '')) || fs.existsSync(path.join(DIST, content.personal.resumeUrl)))

// ---------------------------------------------------------------- JSON-LD
const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])
check('exactly one JSON-LD block', ldBlocks.length === 1, `${ldBlocks.length}`)
let graph = []
try { graph = JSON.parse(ldBlocks[0]?.replace(/\\u003c/g, '<') ?? '{}')['@graph'] ?? [] } catch (e) { check('JSON-LD parses', false, e.message) }
const ofType = (t) => graph.find((n) => [].concat(n['@type']).includes(t))
for (const t of ['Person', 'WebSite', 'ProfilePage', 'FAQPage']) check(`JSON-LD has ${t}`, !!ofType(t))
const person = ofType('Person') ?? {}
check('Person.@id + url + jobTitle + image', !!person['@id'] && person.url === `${SITE_URL}/` && !!person.jobTitle && !!person.image)
check('Person has NO telephone (privacy)', !('telephone' in person))
check('Person.sameAs equals LinkedIn + GitHub', JSON.stringify([...(person.sameAs ?? [])].sort()) === JSON.stringify([content.personal.linkedin, content.personal.github].sort()))
check('Person.knowsAbout non-empty', (person.knowsAbout ?? []).length >= 8)
check('Person.worksFor = current employer', person.worksFor?.name === content.experience[0].company)
check('Person.alumniOf present', !!person.alumniOf)
check('ProfilePage.mainEntity → Person @id', ofType('ProfilePage')?.mainEntity?.['@id'] === person['@id'])
check('ProfilePage.dateModified is ISO date', /^\d{4}-\d{2}-\d{2}/.test(ofType('ProfilePage')?.dateModified ?? ''))

// ---------------------------------------------------------------- AEO: FAQ parity (visible text === markup)
const faqQ = [...html.matchAll(/<h3[^>]*data-faq-q[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => normalize(m[1].replace(/<[^>]+>/g, '')))
const faqA = [...html.matchAll(/<div[^>]*data-faq-a[^>]*>([\s\S]*?)<\/div>/g)].map((m) => normalize(m[1].replace(/<[^>]+>/g, ' ')))
const ldFaq = (ofType('FAQPage')?.mainEntity ?? [])
check('FAQ: 6–10 visible questions', faqQ.length >= 6 && faqQ.length <= 10, `${faqQ.length}`)
check('FAQ: JSON-LD count = visible count', ldFaq.length === faqQ.length, `${ldFaq.length} vs ${faqQ.length}`)
check('FAQ: every JSON-LD question equals visible text', ldFaq.every((q, i) => normalize(q.name) === faqQ[i]))
check('FAQ: every JSON-LD answer equals visible text', ldFaq.every((q, i) => normalize(q.acceptedAnswer?.text ?? '') === faqA[i]))
check('FAQ: answers lead with a direct statement (30–110 words)', faqA.every((a) => { const n = a.split(' ').length; return n >= 30 && n <= 110 }), faqA.map((a) => a.split(' ').length).join(','))
check('FAQ: answers name the subject (entity clarity)', faqA.filter((a) => a.includes('Umesh')).length >= Math.ceil(faqA.length * 0.8))

// ---------------------------------------------------------------- GEO / crawler files
const robots = read('robots.txt') ?? ''
check('robots.txt exists with Sitemap line', robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
for (const bot of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended']) {
  check(`robots.txt allows ${bot}`, new RegExp(`User-agent: ${bot}\\s+Allow: /`, 'i').test(robots))
}
check('robots.txt has no blanket Disallow: /', !/^Disallow:\s*\/\s*$/m.test(robots))
const sitemap = read('sitemap.xml') ?? ''
check('sitemap.xml lists the canonical URL + lastmod', sitemap.includes(`<loc>${SITE_URL}/</loc>`) && /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap))
const llms = read('llms.txt') ?? ''
check('llms.txt: H1 + blockquote summary', /^# Umesh Gorfad/m.test(llms) && /^> .{60,}/m.test(llms))
check('llms.txt: links to llms-full.txt, résumé and profiles', [`${SITE_URL}/llms-full.txt`, `${SITE_URL}${content.personal.resumeUrl}`, content.personal.linkedin, content.personal.github].every((u) => llms.includes(u)))
check('llms.txt has no pronoun drift (he/she/his/her)', !/\b(he|she|his|her|him)\b/i.test(llms))
const full = read('llms-full.txt') ?? ''
check('llms-full.txt has every employer, project and FAQ question', content.experience.every((e) => full.includes(e.company)) && content.projects.every((p) => full.includes(p.name)) && faqQ.every((q) => full.includes(q)))
check('llms-full.txt states a last-updated date', /Last updated: \d{4}-\d{2}-\d{2}/.test(full))
check('visible FAQ has no pronoun drift (he/she/his/her)', !faqA.some((a) => /\b(he|she|his|her|him)\b/i.test(a)))
const headers = read('_headers') ?? ''
check('_headers: CSP + nosniff + immutable asset caching', /Content-Security-Policy:/.test(headers) && /nosniff/.test(headers) && /\/assets\/\*[\s\S]*immutable/.test(headers))

// ---------------------------------------------------------------- performance budget
const assetsDir = path.join(DIST, 'assets')
const files = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : []
const jsGz = files.filter((f) => f.endsWith('.js')).reduce((n, f) => n + gz(fs.readFileSync(path.join(assetsDir, f))), 0)
const cssGz = files.filter((f) => f.endsWith('.css')).reduce((n, f) => n + gz(fs.readFileSync(path.join(assetsDir, f))), 0)
check('JS ≤ 120 KB gzipped', jsGz > 0 && jsGz <= 120 * 1024, `${(jsGz / 1024).toFixed(1)} KB`)
check('CSS ≤ 30 KB gzipped', cssGz > 0 && cssGz <= 30 * 1024, `${(cssGz / 1024).toFixed(1)} KB`)
check('no .png/.glb/.jpg/.jpeg in dist/assets', !files.some((f) => /\.(png|glb|jpe?g|hdr)$/i.test(f)))
const preloaded = [...html.matchAll(/<link[^>]*rel="preload"[^>]*as="font"[^>]*href="([^"]+)"|<link[^>]*href="([^"]+)"[^>]*rel="preload"[^>]*as="font"/g)].map((m) => m[1] || m[2])
check('preloads 2–3 font files', preloaded.length >= 2 && preloaded.length <= 3, `${preloaded.length}`)
const fontBytes = preloaded.reduce((n, p) => n + (fs.existsSync(path.join(DIST, p)) ? fs.statSync(path.join(DIST, p)).size : 0), 0)
const firstLoad = Buffer.byteLength(html) / 4 + jsGz + cssGz + fontBytes // html ≈ 4:1 gz
check('first load (html+css+js+preloaded fonts) ≤ 450 KB', firstLoad <= 450 * 1024, `${(firstLoad / 1024).toFixed(0)} KB`)
check('index.html ≤ 150 KB raw', Buffer.byteLength(html) <= 150 * 1024, `${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`)

finish()

function finish() {
  const total = passed + failures.length
  console.log(`\nverify-build: ${passed}/${total} checks passed`)
  if (failures.length) {
    console.log('\nFAILED:')
    for (const f of failures) console.log(`  ✗ ${f}`)
    process.exit(1)
  }
  console.log('All SEO / AEO / GEO / performance checks green ✓')
}
