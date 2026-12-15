// Shared content for every design variant. Every fact is taken from the résumé PDF / portfolio/src/data/content.js.
// No pronouns for Umesh in third-person text (none were stated).

export const D = {
  name: 'Umesh Gorfad',
  first: 'Umesh',
  last: 'Gorfad',
  title: 'Agentic Full-Stack Developer',
  tagline: "Commerce grad turned developer. I don't just write code — I understand the business it serves.",
  location: 'Surat, Gujarat, India',
  city: 'Surat',
  email: 'gorfadumesh1213@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gorfad-umesh-98711b198/',
  github: 'https://github.com/gorfadumesh',
  resume: '../../portfolio/public/Umesh_Gorfad_Resume.pdf',
  portrait: '../../portfolio/public/umesh-gorfad-800.jpg',
  metrics: [
    { n: 80, pre: '', suf: 'K+', label: 'Users served' },
    { n: 40, pre: '', suf: '+', label: 'Features shipped' },
    { n: 73, pre: '−', suf: '%', label: 'Load time reduced' },
    { n: 5, pre: '', suf: '+', label: 'Years experience' },
  ],
  experience: [
    {
      role: 'Agentic Full-Stack Developer', company: 'UnitPay', sub: 'Monetization engine for AI-native companies', dates: 'Mar 2025 — Present',
      impact: ['2–3×', 'faster delivery'],
      tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Claude Code', 'MCP', 'AWS'],
      bullets: [
        'Building a complete monetization engine using agentic development workflows with Claude Code CLI',
        'Architecting full-stack features with spec-driven development and systems-level thinking',
        'Implementing Stripe Connect payment infrastructure for multi-party billing',
        'Leveraging MCP Protocol for AI-driven UI engineering and automated testing',
      ],
    },
    {
      role: 'React Developer', company: 'xR Studio LLP', sub: '', dates: 'Jun 2023 — Dec 2024',
      impact: ['−73%', 'load time'],
      tech: ['React 18', 'TypeScript', 'Next.js 14', 'Redux Toolkit', 'WebSockets', 'AWS'],
      bullets: [
        'Architected financial dashboards processing $3M+ in daily transactions with 99.9% uptime',
        'Built real-time collaboration features serving 50K+ concurrent users using WebSockets',
        'Reduced application load time by 73% through advanced performance optimization',
        'Integrated AI capabilities using GPT-4 and Claude APIs with custom ML models',
        'Mentored 3 junior developers, accelerating team velocity by 40%',
      ],
    },
    {
      role: 'React Developer', company: 'Webcubic Technologies', sub: '', dates: 'Nov 2021 — May 2023',
      impact: ['$2M', 'series A, MVP helped secure'],
      tech: ['React', 'TypeScript', 'Redux', 'Material-UI', 'GraphQL', 'Jest'],
      bullets: [
        'Shipped 8 production applications from concept to deployment across multiple domains',
        'Built MVP for a funded startup in 8 weeks that helped secure $2M Series A funding',
        'Created enterprise component library reused across 12+ projects, reducing dev time by 35%',
        'Achieved 95+ Lighthouse scores on all PWA projects; reduced bug reports by 70%',
      ],
    },
    {
      role: 'Frontend Developer', company: 'JarvioT Technologies', sub: 'Intern → full-time in 5 months', dates: 'Oct 2020 — Oct 2021',
      impact: ['5 mo', 'intern to full-time'],
      tech: ['React', 'JavaScript ES6+', 'SASS', 'Redux', 'REST APIs', 'Webpack'],
      bullets: [
        'Built 15+ high-converting landing pages performing 12% above industry average',
        'Developed admin dashboards managing 100K+ records; optimized bundles reducing size by 60%',
        'Promoted from intern to full-time in 5 months; received "Rising Star" award',
      ],
    },
  ],
  projects: [
    { name: 'Assessment Automation Platform', type: 'EdTech', role: 'Lead Developer', fig: '4h+', cap: 'saved by tutors, daily',
      desc: 'Automated OMR scanning and real-time grading. Saved tutors 4+ hours daily through intelligent automation.',
      tech: ['Next.js', 'NestJS', 'FastAPI', 'MongoDB', 'AWS', 'Docker', 'Stripe'] },
    { name: 'Wolfpack — Trading Platform', type: 'Fintech', role: 'Frontend Developer', fig: 'Live', cap: 'market data feeds',
      desc: 'Real-time trading platform with live market data feeds, dynamic charts and lending workflows for Dun & Bradstreet.',
      tech: ['React.js', 'Redux', 'Material-UI', 'ApexCharts', 'WebSocket'] },
    { name: 'Nilo — Health Gamification', type: 'HealthTech', role: 'Frontend Developer', fig: 'Sync', cap: 'real-time via Firebase',
      desc: 'Gamified health tracking with real-time Firebase sync and animated dashboards.',
      tech: ['React.js', 'Tailwind CSS', 'Firebase', 'Chart.js'] },
    { name: 'MonkeyBox — Meal Delivery', type: 'Delivery', role: 'Frontend Developer', fig: '2×', cap: 'customer + admin portals',
      desc: 'School meal delivery platform with a customer portal, admin panel and order management dashboards.',
      tech: ['React.js', 'Redux', 'Material-UI', 'REST APIs'] },
  ],
  skills: {
    'AI & Agentic': ['Claude Code', 'Cursor AI', 'GitHub Copilot', 'MCP Protocol', 'GPT-4 API'],
    Frontend: ['React 18', 'Next.js 14', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'MUI', 'Chakra UI'],
    Backend: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'REST APIs', 'GraphQL', 'WebSockets'],
    Database: ['PostgreSQL', 'MongoDB', 'Firebase'],
    'Cloud & DevOps': ['AWS', 'Docker', 'Vercel', 'CI/CD', 'Git'],
    Testing: ['Jest', 'Playwright', 'RTL'],
    Payments: ['Stripe', 'Stripe Connect'],
  },
  method: [
    ['Spec', 'Scope, edge cases and acceptance checks are written before any code.'],
    ['Delegate', 'Claude Code, Cursor and MCP tooling draft and refactor in tight loops.'],
    ['Review', 'Automated visual-regression and unit tests check what the agents produce.'],
    ['Ship', 'Concept to production in weeks, judged on outcomes.'],
  ],
  strengths: [
    ['AI-first development', 'Agentic workflows for 2-3x delivery speed'],
    ['Ship fast', 'Concept to production in weeks'],
    ['Mentorship', 'Grew juniors into senior engineers'],
    ['Full ownership', 'End-to-end: design to deploy'],
  ],
  about: [
    "I started in software as a frontend intern at JarvioT in October 2020, straight after a Bachelor of Commerce, and became a full-time developer within five months. Since then I've shipped production apps across fintech, healthtech, edtech and e-commerce for enterprise clients and funded startups, scaling them to 80K+ active users.",
    'A Commerce background means I read every feature as a business decision: what it costs, what it earns and who it serves. Today I build the monetization engine at UnitPay, using Claude Code, Cursor and MCP to deliver 2-3x faster without giving up spec-driven discipline.',
  ],
  education: 'Bachelor of Commerce · BKNMU, Junagadh · 2017 — 2020',
  languages: ['English', 'Hindi', 'Gujarati'],
}

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const each = (arr, fn) => arr.map(fn).join('')
export const pad = (n, w = 2) => String(n).padStart(w, '0')
export const allSkills = Object.values(D.skills).flat()

/** Small client runtime shared by every page (plain ES5-style, no backticks). */
export const U_JS = String.raw`
var U = {
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  $: function (s, r) { return (r || document).querySelector(s) },
  $$: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) },
  io: function (els, fn, opts) {
    if (!('IntersectionObserver' in window) || U.reduced) { els.forEach(fn); return }
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target) } }) }, opts || { threshold: 0.15 })
    els.forEach(function (e) { o.observe(e) })
  },
  count: function (el) {
    var n = +el.dataset.n, pre = el.dataset.pre || '', suf = el.dataset.suf || ''
    if (U.reduced) { el.textContent = pre + n + suf; return }
    var t0 = performance.now(), d = 1500
    ;(function f(now) { var p = Math.min(1, (now - t0) / d); el.textContent = pre + Math.round(n * (1 - Math.pow(1 - p, 4))) + suf; if (p < 1) requestAnimationFrame(f) })(t0)
  },
  reveal: function (sel, thr) {
    var els = U.$$(sel)
    els.forEach(function (e, i) { e.style.setProperty('--i', i % 6) })
    U.io(els, function (e) { e.classList.add('in'); U.$$('[data-n]', e).forEach(U.count); if (e.dataset && e.dataset.n !== undefined) U.count(e) }, { threshold: thr || 0.15 })
  },
  progress: function (cb) {
    var raf = 0
    function u() { raf = 0; var m = document.documentElement.scrollHeight - innerHeight; cb(m > 0 ? scrollY / m : 0) }
    addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(u) }, { passive: true }); u()
  }
};
document.documentElement.classList.add('js');
`

export const fontsLink = (families) =>
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${families.map((f) => 'family=' + f).join('&')}&display=swap" rel="stylesheet">`

export const page = ({ title, fonts, css, body, js = '', themeColor = '#000' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="${themeColor}">
<script>document.documentElement.classList.add('js')</script>
${fonts}
<style>
*,*::before,*::after{box-sizing:border-box}*{margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}
img,svg,canvas{display:block;max-width:100%}a{color:inherit}ul,ol{list-style:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:2px solid currentColor;outline-offset:3px}
${css}
</style>
</head>
<body>
${body}
<script>${U_JS}${js}</script>
</body>
</html>
`
