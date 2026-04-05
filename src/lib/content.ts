export const siteData = {
  name: 'Ayush Koshta',
  role: 'Staff Frontend Engineer',
  email: 'koshtaayush@gmail.com',
  calLink: 'https://calendar.app.google/fh8iAkGKipRSnp2Y6',
  linkedin: 'https://www.linkedin.com/in/ayush-koshta/',
  github: 'https://github.com/koshtaayush',
  resume: '/resume.pdf',

  hero: {
    eyebrow: 'Staff Frontend Engineer',
    intro: 'Hello, I\'m',
    name: 'Ayush',
    nameLine2: 'Koshta.',
    description: '<strong>Staff-level frontend engineering</strong> for startups that can\'t afford to move slow. Micro-frontends, AI agents, design systems, Core Web Vitals — shipped at scale at Meesho and DocuSign.',
    companies: ['DocuSign', 'ex-Meesho', '9 yrs experience'],
  },

  bento: [
    { label: 'Requests / sec', value: '4K+', sub: 'Meesho micro-frontend at production scale', variant: 'dark' },
    { label: 'Uptime', value: '99.99%', sub: 'maintained continuously', sparkline: true, variant: 'default' },
    { label: 'LCP Optimization', value: '3.5→2.1s', sub: '40% faster · drove conversion lift', variant: 'accent' },
    { label: 'Design System', value: '100+', sub: 'components · 15 teams adopted', variant: 'default' },
    {
      label: 'Currently at',
      value: '',
      title: 'DocuSign — AI-first modernization',
      sub: 'Customer Admin Platform · driving AI agents + workflow automation',
      stack: ['Next.js', 'TypeScript', 'AI Agents', 'React', 'Tailwind', 'Copilot Kit'],
      variant: 'span2-dark',
    },
  ],

  career: [
    {
      period: '2024 — Now',
      company: 'DocuSign',
      role: 'Staff Frontend Engineer',
      location: 'Bengaluru, India',
      current: true,
      description: 'Leading AI-first modernization of the Customer Admin Platform. Driving adoption of Next.js, TypeScript, and AI-powered tooling across the engineering org.',
      highlights: [
        'Built AI agent automating user management, envelope creation & access resets — live from day one',
        'Led migration to Next.js App Router for core admin surfaces',
        'Collaborated across 5+ cross-functional engineering teams',
      ],
      tags: ['Next.js', 'TypeScript', 'Copilot Kit', 'React', 'AI Agents'],
    },
    {
      period: '2021 — 2024',
      company: 'Meesho',
      role: 'Software Architect',
      location: 'Bengaluru, India',
      current: false,
      description: 'Owned frontend architecture for one of India\'s largest e-commerce platforms. Scaled systems to handle millions of daily users across consumer and seller products.',
      highlights: [
        'Spearheaded a scalable micro-frontend architecture handling 4K+ req/s at 99.99% uptime — reduced deployment time by 40% through optimised module loading',
        'Architected a company-wide Design System (Crystal) used by 15+ teams — 100+ components following atomic design, cutting development time by 30%',
        'Established an internal package hosting platform with Verdaccio, saving $50K/year and improving package resolution time by 30%',
        'Led the web platform team of 6 engineers, increasing productivity by 20% through process automation and improved tooling',
        'Reduced LCP from 3.5s → 2.1s — increased user engagement by 18% and conversion rates by 12%',
        'Optimised high-traffic webviews for the Meesho Android app — 99.1% successful load rate, 25% faster time-to-interactive',
        'Implemented self-hosted Sentry, reducing operational costs by $6K/year and improving error detection efficiency',
        'Mentored junior engineers on frontend best practices — reduced onboarding time by 15%',
      ],
      tags: ['Module Federation', 'React', 'Webpack 5', 'Storybook', 'TypeScript', 'Verdaccio', 'Sentry'],
    },
    {
      period: 'Jul 2018 — Sep 2019',
      company: 'redBus',
      role: 'Frontend Engineer',
      location: 'Bengaluru, India',
      current: false,
      description: 'Built the frontend architecture for a B2B platform serving 1500+ bus operators across 6 geographies as a Single Page Application.',
      highlights: [
        'Built B2B SPA architecture supporting 1500+ bus operators across 6 geographies — reduced initial load time by 35%',
        'Built a React-based Design System with Storybook, enabling 30% faster development across 5+ teams',
        'Boosted Lighthouse score by 78% (42 → 75) through code-splitting, lazy loading, and optimised asset delivery',
        'Engaged with stakeholders to gather requirements and align technical decisions with business goals',
        'Recipient: Trailblazer Award (Q3 \'18)',
      ],
      tags: ['React', 'Storybook', 'Performance', 'SPA', 'Lighthouse'],
    },
    {
      period: 'Jan 2016 — Jun 2018',
      company: 'Mindtree',
      role: 'Frontend Developer',
      location: 'Bengaluru, India',
      current: false,
      description: 'Engineered responsive web and m-web platforms for enterprise clients in the hospitality domain.',
      highlights: [
        'Built responsive web and m-web platform for a top global hotel chain — increased booking efficiency by 20%, reduced bounce rates by 15%',
        'Launched 6 major modules in partnership with stakeholders, further enhancing booking efficiency',
        'Optimised performance with Gulp and SASS, reducing CSS bundle size by 30% and improving load time',
      ],
      tags: ['JavaScript', 'HTML/CSS', 'SASS', 'Gulp', 'Responsive Web'],
    },
  ],

  work: [
    {
      num: '001',
      company: 'Meesho · Software Architect · 2021–2024',
      title: 'Micro-Frontend Architecture at Scale',
      description: 'Designed and scaled a micro-frontend system using Module Federation — enabling 20+ independent teams to ship without coordination overhead. 99.99% uptime, 4K+ req/sec in production.',
      tags: ['Module Federation', 'React', 'Webpack 5', 'CI/CD'],
      metric: '4K/s',
      metricSub: 'req handled',
    },
    {
      num: '002',
      company: 'DocuSign · Staff Engineer · 2024–Present',
      title: 'AI Agent for Admin Workflow Automation',
      description: 'Built an internal AI agent using Copilot Kit that automates user management, envelope creation, and access resets. Eliminated hours of daily manual admin work — live in production from day one.',
      tags: ['Copilot Kit', 'OpenAI', 'TypeScript', 'Agents'],
      metric: 'Live',
      metricSub: 'in production',
    },
    {
      num: '003',
      company: 'Meesho · 2022',
      title: 'Design System — 100+ Components',
      description: 'Built a complete design system from zero — 100+ components, full Storybook documentation, accessibility-first, TypeScript throughout. Adopted across 15+ product teams with zero friction.',
      tags: ['Storybook', 'TypeScript', 'WCAG', 'Figma tokens'],
      metric: '15+',
      metricSub: 'teams',
    },
    {
      num: '004',
      company: 'Meesho · Performance',
      title: 'Core Web Vitals Optimization',
      description: 'Diagnosed and resolved performance bottlenecks across Meesho\'s consumer web. Reduced LCP from 3.5s to 2.1s — a 40% improvement that drove measurable gains in engagement and conversions.',
      tags: ['Lighthouse', 'Bundle audit', 'CDN', 'LCP'],
      metric: '↑40%',
      metricSub: 'LCP faster',
    },
  ],

  services: [
    {
      tab: 'Architecture',
      items: [
        {
          icon: '🏗️',
          title: 'Micro-Frontend Architecture',
          description: 'Scalable frontend systems that multiple teams can build on independently. Module Federation, monorepo setup, CI/CD pipelines. Built to handle millions of users without breaking a sweat.',
          tags: ['Module Federation', 'React', 'Next.js', 'Monorepo'],
        },
        {
          icon: '🎨',
          title: 'Design Systems',
          description: 'Component libraries that teams actually adopt. 100+ components, Storybook documentation, accessible by default, typed throughout. I\'ve built one from scratch and scaled it to 15+ teams.',
          tags: ['Storybook', 'TypeScript', 'Tailwind', 'Figma tokens'],
        },
      ],
    },
    {
      tab: 'AI Tools',
      items: [
        {
          icon: '🤖',
          title: 'AI-Powered Internal Tools',
          description: 'Intelligent agents that actually save time. User management, workflow automation, intelligent dashboards. Like the Copilot Kit agent I built at DocuSign — cutting hours of admin work daily.',
          tags: ['Copilot Kit', 'LangChain', 'OpenAI', 'Agents'],
        },
        {
          icon: '⚡',
          title: 'Rapid MVPs',
          description: 'From idea to production-ready in weeks. Clean code, scalable architecture from day one. I\'ve done this multiple times across consumer and enterprise — I know what corners to cut (and what not to).',
          tags: ['Next.js', 'Vercel', 'Supabase', 'TypeScript'],
        },
      ],
    },
    {
      tab: 'Performance & MVPs',
      items: [
        {
          icon: '📊',
          title: 'Core Web Vitals & Performance',
          description: 'Diagnose and fix performance issues at the root. I reduced Meesho\'s LCP from 3.5s to 2.1s — driving measurable gains in engagement. I\'ll find what\'s slowing you down and fix it.',
          tags: ['Lighthouse', 'WebPageTest', 'Bundle audit', 'CDN'],
        },
        {
          icon: '🔍',
          title: 'Frontend Audits',
          description: 'A thorough review of your codebase, architecture, and bottlenecks. Actionable recommendations, prioritized by impact. You leave knowing exactly what to fix and in what order.',
          tags: ['Architecture review', 'Performance', 'DX', 'Security'],
        },
      ],
    },
  ],

  about: {
    title: 'A builder who thinks in systems.',
    paragraphs: [
      'I\'m a Staff-level Frontend & Platform Engineer with nearly a decade of experience building scalable, high-performance web systems for large consumer and enterprise products.',
      'I enjoy working with early-stage and growth-stage teams to turn ideas into reliable, scalable products. I move fast without making a mess, and I care about the code I leave behind — because I know someone else will have to live in it.',
      'Currently driving AI-first modernization at DocuSign. Available for consulting projects on the side.',
    ],
  },

  testimonials: [
    {
      quote: 'One of the strongest frontend architects I\'ve worked with. Brings both depth and speed — a rare combination at the staff level.',
      name: 'Senior Engineer, Meesho',
      role: 'Frontend Platform',
      variant: 'wide-dark',
    },
    {
      quote: 'The AI agent he built genuinely changed how our team operates. Shipped fast, works flawlessly in production every single day.',
      name: 'Team Lead, DocuSign',
      role: 'Customer Admin',
      variant: 'default',
    },
    {
      quote: 'If you need someone who handles architecture, performance, and design systems all at once — Ayush is that person. He thinks at the systems level.',
      name: 'Engineering Manager',
      role: 'ex-Meesho',
      variant: 'default',
    },
  ],
}
