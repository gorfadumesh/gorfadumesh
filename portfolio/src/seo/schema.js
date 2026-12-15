import { SITE, abs } from './site.js'

/**
 * schema.org JSON-LD as one @graph, generated from content.js so structured data can never drift from
 * the visible page. FAQ answers are identical to the visible text (required for FAQ markup).
 * `telephone` is deliberately omitted (scraper/spam exposure; the number stays on the page and résumé).
 */
export function buildJsonLd(content, dateModified) {
  const { personal, experience, skills, education, languages, faq, about } = content
  const personId = `${SITE.url}/#person`
  const siteId = `${SITE.url}/#website`
  const pageId = `${SITE.url}/#webpage`
  const current = experience[0]

  const knowsAbout = [...new Set(Object.values(skills).flat())]

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: personal.name,
    givenName: personal.firstName,
    familyName: personal.lastName,
    jobTitle: personal.title,
    description: `${personal.title} based in ${personal.city}, ${personal.country}. ${about.paragraphs[0]}`.slice(0, 500),
    url: `${SITE.url}/`,
    image: { '@type': 'ImageObject', url: abs(SITE.portrait.path), width: SITE.portrait.width, height: SITE.portrait.height, caption: SITE.portrait.alt },
    email: personal.email,
    address: { '@type': 'PostalAddress', addressLocality: personal.city, addressRegion: personal.region, addressCountry: personal.countryCode },
    worksFor: { '@type': 'Organization', name: current.company, description: current.subtitle },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.school,
      address: { '@type': 'PostalAddress', addressLocality: 'Junagadh', addressRegion: personal.region, addressCountry: personal.countryCode },
    },
    knowsAbout,
    knowsLanguage: languages.map((l) => l.code),
    sameAs: [personal.linkedin, personal.github],
    mainEntityOfPage: { '@id': pageId },
  }

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    url: `${SITE.url}/`,
    name: personal.name,
    description: SITE.description,
    inLanguage: SITE.lang,
    publisher: { '@id': personId },
  }

  const page = {
    '@type': 'ProfilePage',
    '@id': pageId,
    url: `${SITE.url}/`,
    name: SITE.title,
    description: SITE.description,
    inLanguage: SITE.lang,
    isPartOf: { '@id': siteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
    dateModified,
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(SITE.ogImage.path), width: SITE.ogImage.width, height: SITE.ogImage.height },
  }

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${SITE.url}/#faq`,
    isPartOf: { '@id': pageId },
    about: { '@id': personId },
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return { '@context': 'https://schema.org', '@graph': [person, website, page, faqPage] }
}

/** Safe to embed inside <script type="application/ld+json">. */
export const serializeJsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')
