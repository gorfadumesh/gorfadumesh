/**
 * Single source of truth for the site: the page, the JSON-LD, llms.txt, llms-full.txt and the
 * verify script all read from here. Every string must be traceable to the résumé PDF
 * (public/Umesh_Gorfad_Resume.pdf) or the owner's earlier site copy. No pronouns for Umesh in
 * third-person text (none were ever stated) — repeat the name instead.
 */

export const personal = {
  name: 'Umesh Gorfad',
  firstName: 'Umesh',
  lastName: 'Gorfad',
  title: 'Agentic Full-Stack Developer',
  tagline: "Commerce grad turned developer. I don't just write code — I understand the business it serves.",
  subtitle: 'Building with AI-first workflows and shipping 2-3x faster.',
  email: 'gorfadumesh1213@gmail.com',
  phone: '+91 9924992637', // shown on the page + résumé only; intentionally NOT put in JSON-LD / llms.txt
  location: 'Surat, Gujarat, India',
  city: 'Surat',
  region: 'Gujarat',
  country: 'India',
  countryCode: 'IN',
  timeZone: 'Asia/Kolkata',
  careerStart: 'Oct 2020',
  linkedin: 'https://www.linkedin.com/in/gorfad-umesh-98711b198/',
  github: 'https://github.com/gorfadumesh',
  resumeUrl: '/Umesh_Gorfad_Resume.pdf',
  /**
   * Public availability statement. Leave `null` to make no claim at all (default).
   * Example: { label: 'Open to opportunities' } shows a green status dot + stamp on the cover.
   */
  availability: null,
}

/** Trial-balance strip. `prefix` is a typographic minus where the figure is a reduction. */
export const metrics = [
  { value: 80, suffix: 'K+', label: 'Users Served', note: 'Active users across production apps' },
  { value: 40, suffix: '+', label: 'Features Shipped', note: 'End-to-end, design to deploy' },
  { value: 73, prefix: '−', suffix: '%', label: 'Load Time Reduced', note: 'Code splitting and performance work at xR Studio' },
  { value: 5, suffix: '+', label: 'Years Experience', note: 'Shipping production applications since Oct 2020' },
]

/** The hero "statement" receipt: label · value pairs, all taken from the résumé. */
export const receipt = {
  header: 'UnitPay · current',
  number: '0005',
  stamp: { label: 'Current role', tone: 'pos' },
  rows: [
    { k: 'Role', v: 'Agentic Full-Stack' },
    { k: 'Since', v: 'Mar 2025' },
    { k: 'Stack', v: 'React · NestJS · PG' },
    { k: 'Agents', v: 'Claude Code · MCP' },
    { rule: true },
    { k: 'Users served', v: '80,000+', accent: true },
    { k: 'Features shipped', v: '40+', accent: true },
    { k: 'Load time', v: '−73%', accent: true },
    { k: 'Daily volume', v: '$3M+', accent: true },
  ],
}

export const experience = [
  {
    id: 'unitpay',
    role: 'Agentic Full-Stack Developer',
    company: 'UnitPay',
    subtitle: 'Monetization Engine for AI-Native Companies',
    dates: 'Mar 2025 — Present',
    start: '2025-03',
    end: null,
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Claude Code', 'MCP', 'AWS'],
    impact: { figure: '2–3×', caption: 'faster delivery' },
    bullets: [
      'Building complete monetization engine using agentic development workflows with Claude Code CLI',
      'Architecting full-stack features with spec-driven development and systems-level thinking',
      'Implementing Stripe Connect payment infrastructure for multi-party billing',
      'Leveraging MCP Protocol for AI-driven UI engineering and automated testing',
    ],
  },
  {
    id: 'xr-studio',
    role: 'React Developer',
    company: 'xR Studio LLP',
    dates: 'Jun 2023 — Dec 2024',
    start: '2023-06',
    end: '2024-12',
    tech: ['React 18', 'TypeScript', 'Next.js 14', 'Redux Toolkit', 'TailwindCSS', 'WebSockets', 'AWS'],
    impact: { figure: '−73%', caption: 'load time' },
    bullets: [
      'Architected financial dashboards processing $3M+ in daily transactions with 99.9% uptime',
      'Built real-time collaboration features serving 50K+ concurrent users using WebSockets',
      'Reduced application load time by 73% through advanced performance optimization',
      'Integrated AI capabilities using GPT-4 and Claude APIs with custom ML models',
      'Mentored 3 junior developers, accelerating team velocity by 40%',
    ],
  },
  {
    id: 'webcubic',
    role: 'React Developer',
    company: 'Webcubic Technologies',
    dates: 'Nov 2021 — May 2023',
    start: '2021-11',
    end: '2023-05',
    tech: ['React', 'TypeScript', 'Redux', 'Material-UI', 'GraphQL', 'Jest', 'RTL'],
    impact: { figure: '$2M', caption: 'series A, MVP helped secure' },
    bullets: [
      'Shipped 8 production applications from concept to deployment across multiple domains',
      'Built MVP for a funded startup in 8 weeks that helped secure $2M Series A funding',
      'Created enterprise component library reused across 12+ projects, reducing dev time by 35%',
      'Achieved 95+ Lighthouse scores on all PWA projects; reduced bug reports by 70%',
    ],
  },
  {
    id: 'jarviot',
    role: 'Frontend Developer',
    company: 'JarvioT Technologies',
    subtitle: 'Intern → Full-time in 5 months',
    dates: 'Oct 2020 — Oct 2021',
    start: '2020-10',
    end: '2021-10',
    tech: ['React', 'JavaScript ES6+', 'SASS', 'Redux', 'REST APIs', 'Webpack'],
    impact: { figure: '5 mo', caption: 'intern to full-time' },
    bullets: [
      'Built 15+ high-converting landing pages performing 12% above industry average',
      'Developed admin dashboards managing 100K+ records; optimized bundles reducing size by 60%',
      'Promoted from intern to full-time in 5 months; received "Rising Star" award',
    ],
  },
]

export const skills = {
  'AI & Agentic': ['Claude Code', 'Cursor AI', 'GitHub Copilot', 'MCP Protocol', 'GPT-4 API'],
  Frontend: ['React 18', 'Next.js 14', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'MUI', 'Chakra UI'],
  Backend: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'REST APIs', 'GraphQL', 'WebSockets'],
  Database: ['PostgreSQL', 'MongoDB', 'Firebase'],
  'Cloud & DevOps': ['AWS', 'Docker', 'Vercel', 'CI/CD', 'Git'],
  Testing: ['Jest', 'Playwright', 'RTL'],
  Payments: ['Stripe', 'Stripe Connect'],
}

/** "Chart of accounts" codes for the stack section, in display order. */
export const skillCodes = {
  'AI & Agentic': '1000',
  Frontend: '2000',
  Backend: '3000',
  Database: '4000',
  'Cloud & DevOps': '5000',
  Testing: '6000',
  Payments: '7000',
}

export const projects = [
  {
    id: 'assessment',
    name: 'Assessment Automation Platform',
    type: 'EdTech',
    role: 'Lead Developer',
    figure: { value: '4h+', caption: 'Saved by tutors, daily' },
    stamp: { label: 'Shipped', tone: 'accent' },
    description: 'Automated OMR scanning & real-time grading platform. Saved tutors 4+ hours daily through intelligent automation.',
    highlights: [
      'Led full-stack development of an automated assessment platform with OMR scanning and real-time grading',
      'Saved tutors 4+ hours daily through intelligent automation',
      'Integrated Stripe for billing',
    ],
    tech: ['Next.js', 'NestJS', 'FastAPI', 'MongoDB', 'AWS', 'Docker', 'Stripe'],
  },
  {
    id: 'wolfpack',
    name: 'Wolfpack — Trading Platform',
    type: 'Fintech',
    role: 'Frontend Developer',
    figure: { value: 'Real-time', caption: 'Live market data feeds' },
    stamp: { label: 'Client work', tone: 'ink' },
    description: 'Real-time trading platform with live market data feeds, dynamic charts, and lending workflows for Dun & Bradstreet.',
    highlights: ['Built a trading platform with live market data, dynamic charts and lending workflows for Dun & Bradstreet'],
    tech: ['React.js', 'Redux', 'Material-UI', 'ApexCharts', 'WebSocket'],
  },
  {
    id: 'nilo',
    name: 'Nilo — Health Gamification',
    type: 'HealthTech',
    role: 'Frontend Developer',
    figure: { value: 'Live sync', caption: 'Real-time Firebase data' },
    stamp: { label: 'Shipped', tone: 'accent' },
    description: 'Gamified health tracking platform with real-time Firebase sync and animated dashboards.',
    highlights: ['Built gamified health tracking with real-time Firebase sync, animated dashboards and engagement-driven UI'],
    tech: ['React.js', 'Tailwind CSS', 'Firebase', 'Chart.js'],
  },
  {
    id: 'monkeybox',
    name: 'MonkeyBox — Meal Delivery',
    type: 'Delivery',
    role: 'Frontend Developer',
    figure: { value: '2 portals', caption: 'Customer + admin' },
    stamp: { label: 'Shipped', tone: 'accent' },
    description: 'School meal delivery platform with customer portal + admin panel and order management dashboards.',
    highlights: ['Developed a customer portal and admin panel for school tiffin delivery with order management dashboards'],
    tech: ['React.js', 'Redux', 'Material-UI', 'REST APIs'],
  },
]

/** "Method" strip — drawn only from practices the résumé names (spec-driven, Claude Code/Cursor/MCP, visual regression, Jest/Playwright). */
export const method = [
  { n: '01', title: 'Spec', body: 'Spec-driven development: scope, edge cases and acceptance checks are written before any code.' },
  { n: '02', title: 'Delegate', body: 'Claude Code, Cursor and MCP tooling draft and refactor in tight, context-managed loops.' },
  { n: '03', title: 'Review', body: 'Automated visual-regression and unit tests (Playwright, Jest) check what the agents produce.' },
  { n: '04', title: 'Ship', body: 'Concept to production in weeks, judged on outcomes — users served, load time, hours saved.' },
]

/** Skills tape on the cover (subset of `skills`, curated for rhythm). */
export const ticker = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Claude Code', 'MCP Protocol',
  'Cursor AI', 'AWS', 'Docker', 'GraphQL', 'Stripe Connect', 'Playwright', 'Tailwind CSS', 'Firebase',
]

export const strengths = [
  { title: 'AI-First Development', body: 'Agentic workflows for 2-3x delivery speed' },
  { title: 'Ship Fast', body: 'Concept to production in weeks' },
  { title: 'Mentorship', body: 'Grew juniors into senior engineers' },
  { title: 'Full Ownership', body: 'End-to-end: design to deploy' },
]

export const education = {
  degree: 'Bachelor of Commerce',
  school: 'BKNMU, Junagadh',
  years: '2017 — 2020',
  endYear: 2020,
}

export const languages = [
  { name: 'English', code: 'en' },
  { name: 'Hindi', code: 'hi' },
  { name: 'Gujarati', code: 'gu' },
]

/** From the owner's earlier site ("Love to do"). Delete the array if it is out of date. */
export const interests = ['Photography', 'Reading books', 'Travelling', 'Playing instruments']

export const about = {
  // First person, built only from résumé facts. Keep it short: it is a story, not a CV.
  paragraphs: [
    "I started in software as a frontend intern at JarvioT in October 2020, straight after a Bachelor of Commerce, and became a full-time developer within five months. Since then I've shipped production apps across fintech, healthtech, edtech and e-commerce for enterprise clients and funded startups, scaling them to 80K+ active users.",
    'A Commerce background means I read every feature as a business decision: what it costs, what it earns and who it serves. Today I build the monetization engine at UnitPay, using Claude Code, Cursor and MCP to deliver 2-3x faster without giving up spec-driven discipline.',
  ],
  // Entity fact sheet (also feeds llms-full.txt). Pronoun-free by construction.
  facts: [
    ['Role', 'Agentic Full-Stack Developer, UnitPay'],
    ['Based in', 'Surat, Gujarat, India (IST)'],
    ['Experience', '5+ years, since Oct 2020'],
    ['Core stack', 'React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL'],
    ['AI tooling', 'Claude Code, Cursor, MCP Protocol'],
    ['Education', 'Bachelor of Commerce, BKNMU Junagadh (2020)'],
    ['Languages', 'English, Hindi, Gujarati'],
  ],
}

/**
 * AEO: answer-first Q&A. Each answer leads with a direct statement, names the subject, stays
 * 30–110 words and is plain text (identical to the FAQPage JSON-LD). Verified by scripts/verify-build.mjs.
 */
export const faq = [
  {
    q: 'Who is Umesh Gorfad?',
    a: 'Umesh Gorfad is an agentic full-stack developer based in Surat, Gujarat, India, with 5+ years of experience building production web applications with React, Next.js, Node.js and NestJS. A Commerce graduate turned engineer, Umesh currently builds the monetization engine at UnitPay using Claude Code and MCP-based agentic workflows.',
  },
  {
    q: 'What does an agentic full-stack developer do?',
    a: "An agentic full-stack developer builds a product's front end and back end using AI coding agents inside a spec-driven workflow. Umesh Gorfad writes the spec first, delegates drafting and refactoring to Claude Code, Cursor and MCP tooling, and checks the result with automated visual-regression and unit tests, aiming for 2-3x faster delivery.",
  },
  {
    q: 'Which technologies does Umesh Gorfad work with?',
    a: 'Umesh Gorfad works with React 18, Next.js 14 and TypeScript on the front end; Node.js, NestJS, Express.js, FastAPI, GraphQL and WebSockets on the back end; PostgreSQL, MongoDB and Firebase for data; AWS, Docker and Vercel for deployment; Stripe and Stripe Connect for payments; and Jest and Playwright for testing. AI tooling includes Claude Code, Cursor AI, GitHub Copilot, MCP Protocol and the GPT-4 API.',
  },
  {
    q: 'What has Umesh Gorfad built?',
    a: 'Umesh Gorfad has built financial dashboards handling $3M+ in daily transactions at 99.9% uptime, real-time collaboration features for 50K+ concurrent users, an OMR assessment platform that saves tutors 4+ hours a day, and a real-time trading platform for Dun & Bradstreet. Across roles, the applications have scaled to 80K+ active users.',
  },
  {
    q: "What is Umesh Gorfad's work experience?",
    a: 'Umesh Gorfad has been an agentic full-stack developer at UnitPay since March 2025, a React developer at xR Studio LLP (June 2023 to December 2024) and Webcubic Technologies (November 2021 to May 2023), and a frontend developer at JarvioT Technologies (October 2020 to October 2021), joining as an intern and becoming full-time within five months.',
  },
  {
    q: 'How did Umesh Gorfad become a developer?',
    a: 'Umesh Gorfad earned a Bachelor of Commerce from BKNMU, Junagadh, in 2020, then started as a frontend intern at JarvioT Technologies in October 2020. The internship became a full-time role within five months and earned a "Rising Star" award. The Commerce background shapes the approach: understand the business the code serves.',
  },
  {
    q: 'Where is Umesh Gorfad based, and how can I get in touch?',
    a: 'Umesh Gorfad is based in Surat, Gujarat, India (IST, UTC+5:30) and speaks English, Hindi and Gujarati. The best way to reach Umesh is by email at gorfadumesh1213@gmail.com or through LinkedIn; GitHub and a downloadable PDF résumé are linked on this page.',
  },
]
