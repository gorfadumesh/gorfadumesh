import { SITE, abs } from './site.js'

/**
 * GEO / crawler files, generated from content.js at build time.
 *  - llms.txt       : short index for LLM agents (llmstxt.org convention)
 *  - llms-full.txt  : the whole portfolio as clean Markdown, citable and pronoun-free
 *  - robots.txt     : explicit welcome for search + AI crawlers, with how to opt out of training
 *  - sitemap.xml    : single canonical URL with lastmod
 */

const summary = (c) =>
  `${c.personal.title} based in ${c.personal.location}. 5+ years building production web applications with React, Next.js, Node.js and NestJS; currently builds the monetization engine at UnitPay with Claude Code and MCP. Commerce graduate (${c.education.school}, ${c.education.endYear}) turned engineer.`

export function buildLlmsTxt(c) {
  const { personal } = c
  return `# ${personal.name}

> ${summary(c)}

${personal.name}'s portfolio is a single page. The facts below are maintained in one data file, so this index, the page and its structured data agree.

## Portfolio
- [Portfolio home](${SITE.url}/): Cover, key numbers, selected work, experience, method, stack, about and FAQ on one page
- [Full text for LLMs](${SITE.url}/llms-full.txt): The complete portfolio as Markdown, including the FAQ
- [Résumé (PDF)](${abs(personal.resumeUrl)}): Current résumé

## Profiles and contact
- [LinkedIn](${personal.linkedin}): Professional profile
- [GitHub](${personal.github}): Code and repositories
- [Email](mailto:${personal.email}): Direct contact

## Optional
- [Sitemap](${SITE.url}/sitemap.xml)
`
}

export function buildLlmsFull(c, dateModified) {
  const { personal, metrics, experience, projects, skills, method, strengths, education, languages, interests, about, faq } = c
  const out = []
  out.push(`# ${personal.name} — ${personal.title}`, '', `> ${summary(c)}`, '')
  out.push(`Source: ${SITE.url}/`, `Last updated: ${dateModified}`, '')

  out.push('## Key facts')
  for (const [k, v] of about.facts) out.push(`- ${k}: ${v}`)
  out.push('')

  out.push('## Key numbers')
  for (const m of metrics) out.push(`- ${(m.prefix ?? '') + m.value + m.suffix} ${m.label.toLowerCase()} — ${m.note}`)
  out.push('')

  out.push('## About')
  for (const p of about.paragraphs) out.push(p, '')

  out.push('## Experience')
  for (const e of experience) {
    out.push(`### ${e.role} — ${e.company} (${e.dates})`)
    if (e.subtitle) out.push(`${e.subtitle}`)
    out.push(`Impact: ${e.impact.figure} ${e.impact.caption}`, `Stack: ${e.tech.join(', ')}`)
    for (const b of e.bullets) out.push(`- ${b}`)
    out.push('')
  }

  out.push('## Selected projects')
  for (const p of projects) {
    out.push(`### ${p.name} (${p.type}) — ${p.role}`, p.description, `Stack: ${p.tech.join(', ')}`, '')
  }

  out.push('## Skills')
  for (const [group, items] of Object.entries(skills)) out.push(`- ${group}: ${items.join(', ')}`)
  out.push('')

  out.push('## Method (how the work gets done)')
  for (const m of method) out.push(`${m.n}. ${m.title} — ${m.body}`)
  out.push('')

  out.push('## Strengths')
  for (const s of strengths) out.push(`- ${s.title}: ${s.body}`)
  out.push('')

  out.push('## Education', `- ${education.degree}, ${education.school}, ${education.years}`, '')
  out.push('## Languages', `- ${languages.map((l) => l.name).join(', ')}`, '')
  out.push('## Interests', `- ${interests.join(', ')}`, '')

  out.push('## Frequently asked questions')
  for (const f of faq) out.push(`### ${f.q}`, f.a, '')

  out.push('## Contact')
  out.push(`- Email: ${personal.email}`, `- LinkedIn: ${personal.linkedin}`, `- GitHub: ${personal.github}`, `- Résumé (PDF): ${abs(personal.resumeUrl)}`, `- Location: ${personal.location}`, '')
  return out.join('\n')
}

/** Crawlers named explicitly so intent is unambiguous. Search/retrieval agents first, then training crawlers. */
export const AI_BOTS = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent',
  'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'CCBot',
]

export function buildRobots() {
  const lines = [
    '# robots.txt - everything public is welcome, including AI search and assistant crawlers.',
    '# Want to opt out of AI *training* only? Change "Allow: /" to "Disallow: /" for GPTBot, ClaudeBot,',
    '# anthropic-ai, Google-Extended, Applebot-Extended, CCBot, cohere-ai and meta-externalagent below,',
    '# and keep the search/assistant agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User,',
    '# PerplexityBot, Perplexity-User) allowed so answers can still cite this site.',
    '',
    'User-agent: *',
    'Allow: /',
    '',
  ]
  for (const bot of AI_BOTS) lines.push(`User-agent: ${bot}`, 'Allow: /', '')
  lines.push(`Sitemap: ${SITE.url}/sitemap.xml`, '')
  return lines.join('\n')
}

export function buildSitemap(dateModified) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE.url}/</loc>
    <lastmod>${dateModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
}
