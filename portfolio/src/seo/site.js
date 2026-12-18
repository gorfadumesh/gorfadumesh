import { personal } from '../data/content.js'

/**
 * Site-level SEO constants. Pure ESM: imported by the Vite app AND by the Node build scripts.
 *
 * The canonical origin is the SITE_URL env if set, otherwise the production domain below (deliberately
 * not Netlify's `URL` env, which can still point at the *.netlify.app address).
 */
const env = globalThis.process?.env ?? {}
const origin = env.SITE_URL || 'https://themindweave.dev'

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
