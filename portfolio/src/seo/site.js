import { personal } from '../data/content.js'

/**
 * Site-level SEO constants. Pure ESM: imported by the Vite app AND by the Node build scripts.
 *
 * The canonical origin comes from (in order): SITE_URL env, Netlify's `URL` env (so attaching a custom
 * domain in Netlify updates every canonical/OG/sitemap URL automatically), then the default below.
 */
const env = globalThis.process?.env ?? {}
const origin = env.SITE_URL || (env.NETLIFY === 'true' && env.URL) || 'https://umeshgorfad.netlify.app'

export const SITE = {
  url: origin.replace(/\/$/, ''),
  name: personal.name,
  title: `${personal.name} — ${personal.title} · ${personal.city}, ${personal.country}`,
  description:
    'Agentic full-stack developer in Surat, India with 5+ years in React, Next.js, Node.js and NestJS. Builds the monetization engine at UnitPay with Claude Code and MCP.',
  ogDescription: personal.tagline,
  locale: 'en_IN',
  lang: 'en',
  themeColor: '#FFD23F',
  ogImage: { path: '/og.png', width: 1200, height: 630, alt: `${personal.name} — ${personal.title}. I build products that matter.` },
  portrait: { path: '/umesh-gorfad-agentic-full-stack-developer-surat-800.jpg', width: 800, height: 1000, alt: 'Umesh Gorfad, an agentic full-stack developer from Surat, India, smiling in a navy blazer and white t-shirt against a blue background' },
}

export const abs = (p) => `${SITE.url}${p.startsWith('/') ? p : `/${p}`}`
