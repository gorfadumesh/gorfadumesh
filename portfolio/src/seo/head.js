import { SITE, abs } from './site.js'
import { serializeJsonLd } from './schema.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Everything that goes in <head> besides what Vite injects (CSS/JS tags): title, description, canonical,
 * Open Graph, Twitter, icons, manifest, font preloads and the JSON-LD graph.
 */
export function buildHead({ jsonLd, fontPreloads = [] }) {
  const t = esc(SITE.title)
  const d = esc(SITE.description)
  const og = abs(SITE.ogImage.path)
  const tags = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
    `<meta name="author" content="${esc(SITE.name)}">`,
    `<meta name="color-scheme" content="light">`,
    `<meta name="theme-color" content="${SITE.themeColor}">`,
    `<link rel="canonical" href="${SITE.url}/">`,
    `<link rel="sitemap" type="application/xml" href="/sitemap.xml">`,
    // Open Graph
    `<meta property="og:type" content="profile">`,
    `<meta property="og:site_name" content="${esc(SITE.name)}">`,
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${esc(SITE.ogDescription)}">`,
    `<meta property="og:url" content="${SITE.url}/">`,
    `<meta property="og:locale" content="${SITE.locale}">`,
    `<meta property="og:image" content="${og}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="${SITE.ogImage.width}">`,
    `<meta property="og:image:height" content="${SITE.ogImage.height}">`,
    `<meta property="og:image:alt" content="${esc(SITE.ogImage.alt)}">`,
    // Twitter / X
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${esc(SITE.ogDescription)}">`,
    `<meta name="twitter:image" content="${og}">`,
    `<meta name="twitter:image:alt" content="${esc(SITE.ogImage.alt)}">`,
    // Icons + manifest
    `<link rel="icon" href="/favicon.ico" sizes="48x48">`,
    `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
    `<link rel="manifest" href="/site.webmanifest">`,
    // Hero portrait is the LCP element
    `<link rel="preload" as="image" type="image/avif" imagesrcset="/umesh-gorfad-agentic-full-stack-developer-surat-480.avif 480w, /umesh-gorfad-agentic-full-stack-developer-surat-800.avif 800w, /umesh-gorfad-agentic-full-stack-developer-surat-1122.avif 1122w" imagesizes="(max-width: 1000px) 340px, 420px" fetchpriority="high">`,
    // Above-the-fold fonts (hashed filenames discovered after the build)
    ...fontPreloads.map((href) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${href}">`),
    // Structured data (AEO/GEO)
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
  ]
  return tags.join('\n    ')
}
