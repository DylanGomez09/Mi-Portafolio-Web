import {
  hero,
  mentions,
  navLinks,
  projectFilters,
  projects,
  site,
  skillGroups,
} from '../data/portfolio';
import type { Translations } from './es';

const projectCopy: Record<string, { kind: string; description: string; highlight?: string }> = {
  alinea: {
    kind: 'Web app · AI',
    highlight: '+900 visits / day',
    description:
      'Tailor your CV to a job posting and see how an ATS filter reads it: score, missing keywords and a rewritten version that never invents data.',
  },
  barra: {
    kind: 'SaaS',
    description:
      'SaaS for gyms: client CRM, billing and routines, plus a mobile app with QR check-ins and self-service renewals.',
  },
  'travio-ai': {
    kind: 'Web app · AI',
    description: 'Travel itineraries generated with Gemini, based on budget and interests.',
  },
  'yf-portfolio': {
    kind: 'Landing page',
    description: 'Personal website for a professional photographer.',
  },
  'almacen-preciso': {
    kind: 'Mobile app',
    description:
      'Inventory with low-stock alerts, owner approvals, team roles and push notifications.',
  },
  'sia-tec': {
    kind: 'School project · AI',
    description:
      'AI-powered appointment automation for health centres, with app and blog. Featured by El Diario Sur.',
  },
};

const skillLabels = [
  'Frontend',
  'Mobile',
  'Backend',
  'Cloud',
  'AI',
  'DevOps & tools',
];

const mentionCopy: Record<string, { kind: string; description: string }> = {
  'El Diario Sur': {
    kind: 'Press',
    description: 'Featured SIA-TEC for improving response times in medical emergency rooms.',
  },
  CoreByte: {
    kind: 'Collaboration',
    description:
      'Frontend architecture for a school app: teacher administration and student enrolment.',
  },
};

export const en: Translations = {
  site: {
    ...site,
    role: 'Full Stack Developer',
    tagline: 'Turning processes into systems.',
    availability: 'Available for projects',
  },
  navLinks: navLinks.map((link, index) => ({
    label: index === 0 ? 'Projects' : 'Services',
    href: String(link.href),
  })),
  hero: {
    index: hero.index,
    label: 'Home',
    description:
      'I build web, mobile and backend software to bring order to a business operation. Scope and cost are agreed before writing code.',
  },
  about: {
    paragraphs: [
      "I'm Dylan Gómez. I build software to bring order to a business operation, mostly on web and mobile.",
      'I work with React, TypeScript and Node.js. I define scope with whoever hires me and deliver in stages, with something usable in every iteration.',
      'When AI adds real value, I integrate it with validation and human oversight. What I build is documented and maintained.',
    ],
    tags: ['Web development', 'Mobile development', 'Backend', 'Artificial intelligence'],
  },
  skillGroups: skillGroups.map((group, index) => ({
    label: skillLabels[index] ?? group.label,
    items: [...group.items],
  })),
  projectFilters: [...projectFilters],
  projects: projects.map((project) => {
    const copy = projectCopy[project.slug];
    return {
      ...project,
      kind: copy?.kind ?? project.kind,
      description: copy?.description ?? project.description,
      highlight: copy?.highlight ?? project.highlight,
      tech: project.tech.map((item) => (item === 'IA' ? 'AI' : item)),
    };
  }),
  mentions: mentions.map((mention) => ({
    ...mention,
    kind: mentionCopy[mention.outlet]?.kind ?? mention.kind,
    description: mentionCopy[mention.outlet]?.description ?? mention.description,
  })),
  processSteps: [
    {
      phase: 'Discovery',
      title: 'Understand the business',
      description: 'How you work today, who uses the system and where time is lost.',
      output: 'Process map',
    },
    {
      phase: 'Definition',
      title: 'Agree on scope',
      description: "What's in, what's expected and what it costs. All in writing.",
      output: 'Proposal and priorities',
    },
    {
      phase: 'Design',
      title: 'Prototype the solution',
      description: 'Clickable flows and screens before writing code.',
      output: 'Clickable prototype',
    },
    {
      phase: 'Build',
      title: 'Build in iterations',
      description: 'Short deliveries with demos you can try and correct.',
      output: 'Working demo',
    },
    {
      phase: 'Validation',
      title: 'Test before launch',
      description: 'Full flows, permissions, performance and accessibility.',
      output: 'QA checklist',
    },
    {
      phase: 'Deployment',
      title: 'Launch and support',
      description: 'Production, documentation and support for whatever comes next.',
      output: 'Live system',
    },
  ],
  services: [
    {
      title: 'Custom web applications',
      description:
        'Management systems, dashboards and platforms that replace loose spreadsheets and bring order to daily operations.',
      items: ['React, Next.js and Astro', 'Node.js and PostgreSQL', 'Authentication and roles'],
    },
    {
      title: 'Mobile apps',
      description:
        'iOS and Android apps from a single codebase, connected to the same backend as your system.',
      items: ['React Native and Expo', 'Push notifications', 'Flows for customers and teams'],
    },
    {
      title: 'Automation and AI',
      description:
        'I integrate models like Gemini or Claude into concrete tasks, with validation and human oversight where it matters.',
      items: ['Classify and summarise', 'Generate content', 'Assistants over your own data'],
    },
    {
      title: 'Websites and landing pages',
      description:
        'Fast, accessible sites built to rank, turn visits into enquiries and measure what happens.',
      items: ['Astro and Tailwind CSS', 'Technical SEO and Core Web Vitals', 'Analytics and conversion'],
    },
    {
      title: 'Evolution and support',
      description:
        'Improvements, fixes and new features on systems already in production, without slowing the business down.',
      items: ['Staged deliveries', 'Documentation', 'Monitoring and maintenance'],
    },
  ],
  serviceAudiences: [
    'Small businesses that need to bring order to sales, stock or customer service.',
    'Founders who want to launch a digital product without improvising.',
    'Professionals who need a website that generates real enquiries.',
    'Teams looking to strengthen frontend, backend or AI integrations.',
  ],
  serviceSteps: [
    {
      title: 'Discovery',
      description:
        'I understand how you work today, who uses the system and where time is lost. That defines the scope.',
    },
    {
      title: 'Iterations',
      description:
        'I design and build in stages, with working demos to try and correct before moving on.',
    },
    {
      title: 'Launch',
      description:
        'I deploy, document and support the rollout. Then we review what is worth improving.',
    },
  ],
  serviceFaqs: [
    {
      question: 'Do you work with clients outside Buenos Aires?',
      answer:
        'Yes. I work remotely with clients in Argentina and abroad, with video calls and staged deliveries.',
    },
    {
      question: 'How is the budget defined?',
      answer:
        'First I review the process and goals. Then I send a proposal with deliverables, timelines and a price per stage, before writing code.',
    },
    {
      question: 'How long does a project take?',
      answer:
        "It depends on scope. A landing page or corporate site can be done in a few weeks; a custom system with backend, roles and a mobile app takes several months.",
    },
    {
      question: 'Which technologies do you use?',
      answer:
        'React, Next.js, Astro and TypeScript on the frontend; Node.js, Express and PostgreSQL on the backend; React Native and Expo for mobile. I add Gemini or Claude when AI brings real value.',
    },
    {
      question: 'Can I request changes during development?',
      answer:
        'Yes. I work in short iterations with working demos so you can try and adjust things before we move to the next stage.',
    },
    {
      question: 'Do you offer maintenance after launch?',
      answer:
        'Yes. I can provide support, monitoring and new features, or hand over a documented project your team can maintain.',
    },
  ],
  ui: {
    skip: 'Skip to content',
    nav: {
      aria: 'Main navigation',
      homeAria: 'Dylan Gómez — go to home',
      clockAria: 'Local time in Buenos Aires',
      contact: 'Contact',
      switchAria: {
        es: 'Switch to English',
        en: 'Switch to Spanish',
      },
    },
    hero: {
      srRole: '— Full Stack Developer in Buenos Aires',
      role: 'Full Stack Developer.',
      viewProjects: 'View projects',
      needSystem: 'Need a system? View services →',
    },
    about: {
      title: 'Profile',
      label: 'About me',
      areasAria: 'Areas of work',
      photoAlt: 'Dylan Gómez, full stack developer in Buenos Aires',
      cta: 'How I can help',
    },
    projects: {
      title: 'Projects',
      label: 'Selected work',
      filterAria: 'Filter projects by category',
      filterLabels: {
        Todos: 'All',
        SaaS: 'SaaS',
        Web: 'Web',
        Móvil: 'Mobile',
        IA: 'AI',
      },
      countLabel: 'projects',
      clientAria: 'Client project',
      featured: 'Featured',
      view: 'View',
      code: 'Code',
      stackAria: 'Stack',
      openNewTab: 'opens in a new tab',
      viewAria: 'View {title} ({newTab})',
      codeAria: 'View the code for {title} on GitHub ({newTab})',
      bridge: 'Have a project in mind?',
      bridgeCta: 'Get in touch',
    },
    mentions: {
      newTab: '(opens in a new tab)',
      headline:
        'Students from the San Vicente technical school developed a programme to speed up care at health centres',
    },
    process: {
      title: 'How I work',
      label: 'Lifecycle',
      description:
        'From discovery to production, with the same method for web, mobile or AI. Six stages, no black boxes.',
      deliverable: 'Deliverable',
      closing: 'Changes are assessed and added to the scope with their impact on time and cost.',
    },
    footer: {
      contactMeta: '03 / Contact',
      headline: 'Have a project in mind?',
      headlineCta: "Let's talk.",
      description: 'Write to me with your idea or your problem. I will reply with concrete questions and next steps.',
      work: 'Work',
      projects: 'Projects',
      network: 'Network',
      code: 'Code',
      localTime: 'Local time',
      gmt: 'GMT−3 · Argentina',
      services: 'Services',
      contact: 'Contact',
      privacy: 'Privacy',
      backToTop: 'Back to top',
    },
    home: {
      title: 'Dylan Gómez — Full Stack Developer in Buenos Aires',
      description:
        'Portfolio of Dylan Gómez, a Full Stack developer in Buenos Aires. I build software to bring order to a business operation: web, mobile and backend.',
    },
    services: {
      title: 'Custom software development in Buenos Aires | Dylan Gómez',
      description:
        'Web and mobile apps, custom software, AI automation and fast websites for small businesses and founders. Based in Buenos Aires, working remotely.',
      breadcrumbHome: 'Home',
      breadcrumbServices: 'Services',
      mailSubject: 'Enquiry about a project',
      metaServices: 'Services / 2026',
      metaRemote: 'Buenos Aires · Remote',
      h1: 'Software that brings order to',
      h1Accent: 'your business.',
      intro:
        'I design and build web and mobile applications, custom systems and AI automations for small businesses, professionals and teams that need concrete results.',
      ctaPrimary: 'Tell me about your project',
      ctaSecondary: 'View projects',
      teamQuestion: 'Looking to join a team?',
      teamLink: 'See my portfolio →',
      section1Title: 'What I do',
      section1Label: 'Services',
      section1Description:
        'One service per need, not per technology. If your problem does not fit any of them, we can still talk it through.',
      includesAria: 'Includes {title}',
      nextStep: 'Next step',
      nextStepTitle: "Don't know where to start?",
      nextStepDescription:
        "Tell me the problem, even if you don't have the solution yet. I'll help you define the scope and what's worth building first.",
      nextStepCta: "Let's talk",
      section2Title: 'Who I work for',
      section2Label: 'Profiles',
      section3Title: 'How I work',
      section3Label: 'Process',
      section3Description:
        'Short stages, clear deliverables and demos you can try. No surprises at the end.',
      stage: 'Stage',
      section4Title: 'Frequently asked questions',
      section4Label: 'Before we start',
      section4Description: 'What people usually ask me before starting a project.',
      contactLabel: 'Contact',
      contactTitle: 'Tell me what you need.',
      contactDescription:
        'Write to me with the problem or the idea, and I will reply with concrete questions and the next steps. No obligation.',
      contactCta: 'Write to me',
      contactLinkedin: 'or via LinkedIn',
    },
    link: {
      title: 'Links and contact',
      description:
        'Digital card of Dylan Gómez, full stack developer in Buenos Aires. LinkedIn, GitHub, email and portfolio in one place.',
      breadcrumbHome: 'Home',
      breadcrumbLinks: 'Links',
      avatarAlt: 'Portrait of Dylan Gómez',
      navAria: 'Links',
      qrButton: 'View my QR',
      footerBack: 'Back to portfolio',
      footerPrivacy: 'Privacy',
      dialogEyebrow: 'Digital card',
      dialogTitle: 'My digital card',
      dialogClose: 'Close',
      qrAlt: 'QR code with Dylan Gómez’s links',
      qrDescription: 'Scan to open these links on another device.',
      emailLabel: 'Email',
    },
    privacy: {
      title: 'Privacy',
      description: 'What data is measured on Dylan Gómez’s portfolio: Microsoft Clarity and Umami.',
      breadcrumbHome: 'Home',
      breadcrumbPrivacy: 'Privacy',
      back: 'Back to portfolio',
      eyebrow: 'Privacy',
      h1: 'What is measured on this site',
      intro:
        'I use two tools to understand how the portfolio is used. I do not sell data, build advertising profiles or share information with third parties beyond those providers.',
      updated: 'October 2026',
      whatHeading: 'What is measured',
      whatBody:
        'Visits, page views, referrer, device type, browser, approximate country and clicks on links such as projects, GitHub, LinkedIn or email. This helps me see which sections get read and which links get used.',
      clarityBody1:
        'It generates heatmaps and anonymous session recordings: mouse movements, scrolling and clicks. It uses the _clck and _clsk cookies, and data is processed on Microsoft servers. Sensitive content is masked and passwords or form data are not recorded.',
      clarityIntro: 'You can read the',
      clarityLink: 'Microsoft privacy statement',
      umamiBody:
        'It measures aggregated statistics without cookies, personal identifiers or stored IP addresses. It cannot track you across sites. The provider’s policy is at umami.is/privacy.',
      optionsHeading: 'Your options',
      optionsBody:
        'Umami respects the Do Not Track signal from your browser. If you also want to avoid Clarity, you can block clarity.ms scripts with an extension or in your browser settings. To ask about, correct or request deletion of data, write to me and I will handle it with the provider.',
      contactHeading: 'Contact',
      contactBody: 'Controller: Dylan Ezequiel Gómez, Buenos Aires, Argentina.',
      lastUpdated: 'Last updated:',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has moved.',
      eyebrow: 'Error 404',
      outOfScope: 'Out of scope',
      h1: 'This page',
      h1Accent: 'does not exist.',
      body: 'The link may be old or mistyped. From here you can go back to the portfolio or see the services.',
      homeCta: 'Back to home',
      servicesCta: 'View services',
    },
  },
};
