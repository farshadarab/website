export type ProjectProvenance =
  | 'Independently built'
  | 'Client consulting work'
  | 'Founder-led product work'
  | 'Prototype / Experiment';

export type ConversationTopic =
  | 'Full-time opportunity'
  | 'Fractional / Contract Project'
  | 'Agency Partnership'
  | 'Professional Conversation';

export interface ProjectItem {
  id: string;
  featured: boolean;
  indexLabel?: string;
  title: string;
  shortDescription: string;
  category: string;
  role: string;
  provenance: ProjectProvenance;
  status: string;
  problem: string;
  approach: string;
  implementation: string;
  resultOrStatus: string;
  focusAreas?: string[];
  inputs?: string[];
  outputs?: string[];
  technology: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export interface CapabilityGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface RecommendationItem {
  id: string;
  author: string;
  title: string;
  quote: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  monogram: 'FA',
  photoUrl: './assets/aistudio/1783674539212_3d78ad28.png',
  aboutPhotoUrl: './assets/aistudio/1794145573075_9e983fe5.jpeg',
  name: 'Farshad Arab',
  role: 'GTM Engineer & Technical Product Marketing Manager',
  headline:
    'Turning product insight and AI workflows into better B2B go-to-market execution.',
  intro:
    'I combine technical product marketing, customer intelligence, and hands-on AI workflows to help B2B SaaS and AI teams sharpen positioning and build repeatable growth operations.',
  backgroundLine:
    'MSc Electrical Engineering · MBA · Ex-Founder · Top 1% ADPList Mentor (500+ Sessions)',
  locationLine: 'Armenia (UTC+4) · Working with international B2B teams',
  email: 'arab.m.farshad@gmail.com',
  linkedin: 'https://linkedin.com/in/frar',
  xUrl: 'https://x.com/farshadmarab',
  xHandle: '@farshadmarab',
  aboutParagraphs: [
    "I'm an engineer by education, an entrepreneur by experience, and a product and growth professional by practice.",
    'My background combines electrical engineering, business education, product development, and go-to-market execution. Over the years, I have worked across product launches, market research, customer intelligence, business development, and technology-enabled operations.',
    'I enjoy working on problems where commercial thinking and technical execution need to come together—whether joining an ambitious B2B SaaS or AI team full-time, or partnering on focused fractional GTM engagements.',
  ],
  education: [
    {
      degree: 'MBA',
      institution: 'Shahid Beheshti University',
    },
    {
      degree: 'MSc, Electrical Engineering',
      institution: 'Shahid Beheshti University',
    },
    {
      degree: 'BSc, Engineering',
      institution: 'Azad University',
    },
  ],
  mentorship: {
    recognition: 'Top 1% ADPList Mentor',
    detail: '500+ completed mentorship sessions',
  },
} as const;

export const HERO_OVERVIEW_CELLS = [
  { value: '20+', label: 'Product Launches', sub: '5+ markets · iThemelandCo' },
  { value: '8,500+', label: 'B2B Accounts', sub: 'Enabled · GoalEarn' },
  { value: '+57%', label: 'Revenue Conv.', sub: 'Quarterly · GoalEarn' },
  { value: '500+', label: 'Mentor Sessions', sub: 'Top 1% ADPList' },
  { value: 'MSc + MBA', label: 'Hybrid Foundation', sub: 'Engineering & Business' },
  { value: 'UTC+4', label: 'Global Overlap', sub: 'EU · UK · UAE · US AM' },
] as const;

export const IMPACT_METRICS = [
  {
    value: '20+',
    label: 'Product launches across 5+ markets',
    attribution: 'iThemelandCo',
  },
  {
    value: '8,500+',
    label: 'Professional accounts enabled',
    attribution: 'GoalEarn International',
  },
  {
    value: '500+',
    label: 'Mentorship sessions completed',
    attribution: 'Top 1% ADPList Mentor',
  },
  {
    value: '+57%',
    label: 'Quarterly revenue conversion improvement',
    attribution: 'GoalEarn International',
  },
] as const;

export const FLOATING_HERO_CARDS = [
  { id: 'pos', side: 'left' as const, label: 'Product Positioning', tone: 'blue' as const, top: '12%', rotate: '-2.5deg', anim: 'ge-float-a' },
  { id: 'crm', side: 'left' as const, label: 'CRM Enrichment', tone: 'mint' as const, top: '44%', rotate: '2deg', anim: 'ge-float-b' },
  { id: 'voc', side: 'left' as const, label: 'VoC Intelligence', tone: 'warm' as const, top: '75%', rotate: '-2deg', anim: 'ge-float-c' },
  { id: 'gtm', side: 'right' as const, label: 'B2B GTM Strategy', tone: 'mint' as const, top: '14%', rotate: '2.5deg', anim: 'ge-float-b' },
  { id: 'ai', side: 'right' as const, label: 'AI Workflows', tone: 'blue' as const, top: '46%', rotate: '-2deg', anim: 'ge-float-c' },
  { id: 'revops', side: 'right' as const, label: 'RevOps Analytics', tone: 'warm' as const, top: '76%', rotate: '2deg', anim: 'ge-float-a' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crm-enrichment-lead-intel',
    featured: true,
    indexLabel: '01',
    title: 'CRM Enrichment & Lead Intelligence Workflow',
    shortDescription:
      'An AI-assisted workflow designed to improve CRM data quality and support better lead intelligence using Google Sheets and Gemini.',
    category: 'GTM Engineering / AI Automation',
    role: 'Independent GTM Engineering Project',
    provenance: 'Independently built',
    status: 'Working independent workflow',
    problem:
      'B2B revenue teams frequently work with incomplete prospect spreadsheets and inconsistent account notes, forcing manual research before outreach or qualification.',
    approach:
      'Designed a lightweight, human-reviewed enrichment workflow in Google Sheets powered by Gemini and Google AI Studio to parse prospect records, structure company context, and organize research notes consistently.',
    implementation:
      'Connects structured prospect tables in Google Sheets to Gemini prompts tailored for B2B research extraction, outputting normalized company summaries, positioning signals, and qualification notes ready for human validation before CRM entry.',
    resultOrStatus:
      'Independently built and tested with Google Sheets, Gemini, and Google AI Studio. Designed deliberately around human review and validation rather than unsupervised automation.',
    focusAreas: [
      'CRM data enrichment',
      'Lead intelligence & structured extraction',
      'AI-assisted prospect research',
      'Human review and validation gates',
    ],
    technology: ['Google Sheets', 'Gemini', 'Google AI Studio'],
  },
  {
    id: 'voc-content-intelligence',
    featured: true,
    indexLabel: '02',
    title: 'Voice of Customer & Content Intelligence Workflow',
    shortDescription:
      'An AI-assisted workflow connecting customer insights, website intelligence, competitor research, and search performance to inform content and positioning decisions.',
    category: 'GTM Engineering / Product Marketing',
    role: 'Independent GTM & Product Marketing Project',
    provenance: 'Independently built',
    status: 'Working independent workflow',
    problem:
      'Customer feedback, search console diagnostics, and competitor messaging typically live in separate silos—disconnecting day-to-day content execution from actual buyer language and positioning gaps.',
    approach:
      'Built an intelligence workflow that brings together CRM customer notes, website and blog pages, competitor signals, and Google Search Console performance data to surface structured customer insights and content opportunities.',
    implementation:
      'Synthesizes multi-source inputs using Gemini AI alongside Google Sheets and Google Search Console exports to draft customer insight summaries, website messaging recommendations, positioning suggestions, SEO content plans, and social content directions—with human review before any strategic decision or publication.',
    resultOrStatus:
      'Independently built to bridge product marketing research with practical content execution under clear human-in-the-loop editorial control.',
    inputs: [
      'CRM customer information',
      'Website and blog content',
      'Competitor intelligence',
      'Google Search Console data',
      'Customer feedback and market signals',
    ],
    outputs: [
      'Customer insight summaries',
      'Content opportunities & SEO content plans',
      'Website messaging & positioning suggestions',
      'Social media content directions',
    ],
    technology: [
      'Gemini AI',
      'Google Search Console',
      'Google Sheets',
      'Website & CRM data sources',
    ],
  },
  {
    id: 'growthos',
    featured: false,
    title: 'GrowthOS — Content Engineering & Revenue Intelligence',
    shortDescription:
      'Modular system exploring unified search diagnostics, CRM customer context, competitor tracking, and rule-checked publishing workflows.',
    category: 'GTM Engineering',
    role: 'Independent Builder & Architect',
    provenance: 'Independently built',
    status: 'Independent build',
    problem:
      'Marketing and GTM teams often manage SEO diagnostics, CRM customer objections, and editorial publishing across disconnected tools.',
    approach:
      'Architected a TypeScript monorepo connecting search performance signals, CRM customer context, and structured publishing checks.',
    implementation:
      'Structured modular connectors for WordPress, Google Search Console, CRM data sources, and Gemini-assisted content checks with explicit publishing rules.',
    resultOrStatus:
      'Independently built system demonstrating end-to-end architecture across content operations and revenue intelligence.',
    technology: ['TypeScript', 'WordPress', 'Google Search Console', 'Gemini AI'],
  },
  {
    id: 'jobpilot-v4',
    featured: false,
    title: 'JobPilot V4 — AI Job Discovery and Enrichment Workflow',
    shortDescription:
      'Multi-source discovery and research workflow combining public feeds, contact lookup workflows, ATS alignment analysis, and human-approved drafting.',
    category: 'AI Workflow / Prototyping',
    role: 'Independent AI Workflow Builder',
    provenance: 'Prototype / Experiment',
    status: 'Independent prototype',
    problem:
      'Tracking distributed role openings, researching hiring context, and tailoring positioning manually across many listings is repetitive and fragmented.',
    approach:
      'Built an end-to-end personal workflow combining feed aggregation, enrichment lookup steps, keyword alignment diagnostics, and human-gated email drafts.',
    implementation:
      'Implemented a React and TypeScript interface backed by Express routes, Gemini analysis, and explicit human approval gates before any external outreach.',
    resultOrStatus:
      'Personal independent build used to prototype human-in-the-loop discovery and enrichment workflows.',
    technology: ['React', 'TypeScript', 'Express', 'Gemini AI', 'Apollo / Hunter APIs'],
  },
  {
    id: 'goalearn-ops-hub',
    featured: false,
    title: 'GoalEarn Operations Hub — CRM & Proposal Automation',
    shortDescription:
      'Internal bilingual CRM and proposal preparation system built to coordinate multi-service client and mentorship operations.',
    category: 'RevOps / Internal Product',
    role: 'Founder & Product Lead',
    provenance: 'Founder-led product work',
    status: 'Founder-led internal build',
    problem:
      'Operating multi-service international programs across bilingual audiences created manual tracking overhead and inconsistent proposal follow-ups.',
    approach:
      'Consolidated pipeline tracking, proposal preparation, and follow-up workflows into a unified operational workspace.',
    implementation:
      'Built with TypeScript, React, Prisma, PostgreSQL, and Google APIs to streamline internal client coordination and proposal generation.',
    resultOrStatus:
      'Founder-led product initiative supporting operational coordination across GoalEarn programs.',
    technology: ['TypeScript', 'React', 'Prisma', 'PostgreSQL', 'Google APIs'],
  },
  {
    id: 'personal-work-intelligence',
    featured: false,
    title: 'Personal Work Intelligence — AI-Assisted Workflow Analysis',
    shortDescription:
      'Experimental session-context analyzer exploring how structured Gemini prompts can diagnose digital workflow friction.',
    category: 'AI Experiment',
    role: 'Independent Builder',
    provenance: 'Prototype / Experiment',
    status: 'Prototype / Experiment',
    problem:
      'Understanding where complex analytical work loses focus across tools is difficult without structured reflection on session context.',
    approach:
      'Prototyped a lightweight diagnostic interface inspired by session-analysis tools to summarize workflow patterns.',
    implementation:
      'Built in Google AI Studio with React, TypeScript, and Gemini AI to test structured behavioral summaries.',
    resultOrStatus:
      'Exploratory prototype built to test practical AI-assisted workflow diagnostics.',
    technology: ['Google AI Studio', 'Gemini AI', 'TypeScript', 'React'],
  },
  {
    id: 'b2b-consulting',
    featured: false,
    title: 'B2B Market Research, Positioning & USP Consulting',
    shortDescription:
      'Market research, Voice of Customer synthesis, competitive teardowns, and GTM launch design for B2B and marketplace teams.',
    category: 'Product Marketing & GTM Consulting',
    role: 'Independent Product Marketing Consultant',
    provenance: 'Client consulting work',
    status: 'Completed client engagements',
    problem:
      'Growing teams across logistics, marketplaces, and specialized B2B categories needed clearer differentiation and structured launch plans.',
    approach:
      'Conducted primary market research, structured competitor benchmarking, Voice of Customer synthesis, and USP positioning workshops.',
    implementation:
      'Delivered tailored GTM launch designs for Melcologistic, marketplace product and VoC growth strategy for Interveasy, and competitor analysis & USP frameworks for Rasad Sarmayeh and Matiloos.',
    resultOrStatus:
      'Completed advisory engagements equipping client leadership teams with clearer positioning and commercial launch playbooks.',
    technology: [
      'Market Research',
      'Competitive Benchmarking',
      'USP Design',
      'Voice of Customer',
      'GTM Launch Planning',
    ],
  },
  {
    id: 'econer-mvp',
    featured: false,
    title: 'Econer — Product Development and MVP',
    shortDescription:
      'Mobile MVP product scoping, customer discovery, and early go-to-market validation.',
    category: 'Product Strategy & MVP',
    role: 'Co-Founder & Head of Product',
    provenance: 'Founder-led product work',
    status: 'Founder-led product initiative',
    problem:
      'Validating an early-stage mobile concept required balancing user discovery, scope discipline, and practical engineering trade-offs.',
    approach:
      'Led user interviews, MVP feature prioritization, product specification, and initial market validation.',
    implementation:
      'Translated early market research into a focused mobile MVP scope, coordinating product and technical execution from concept through early testing.',
    resultOrStatus:
      'Founder-led product development initiative bridging customer research with hands-on MVP execution.',
    technology: ['Product Discovery', 'MVP Scoping', 'Mobile Product Strategy', 'GTM Validation'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'independent',
    organization: 'Independent GTM & AI Engineering Practice',
    role: 'Fractional GTM Engineer & AI Architect',
    period: 'Sep 2025 – Present',
    summary:
      'Building independent GTM systems, AI-assisted workflows, and technical product marketing solutions.',
    highlights: [
      'Designed and built AI-assisted CRM enrichment, lead intelligence, and Voice of Customer content workflows.',
      'Prototyped human-in-the-loop GTM systems connecting customer insights, search performance, and structured research.',
    ],
  },
  {
    id: 'ithemelandco',
    organization: 'iThemelandCo',
    role: 'Senior Product Marketing Manager',
    period: 'Oct 2025 – Nov 2026',
    highlights: [
      'Led 20+ product and feature launches across 5+ markets and reduced GTM turnaround time by 30%.',
      'Improved organic acquisition by 40% and delivered 30% seasonal revenue uplift.',
      'Benchmarked 50+ competing products and features to sharpen commercial positioning.',
    ],
  },
  {
    id: 'tapsi',
    organization: 'Tapsi',
    role: 'Marketing Operations & Campaign Performance Manager',
    period: 'Dec 2024 – Oct 2025',
    highlights: [
      'Analyzed 100K+ user interactions and benchmarked 30+ competitors to inform campaign decisions.',
      'Reduced reporting time by 60% through analytics and reporting automation.',
      'Improved CAC efficiency by 20%.',
    ],
  },
  {
    id: 'goalearn',
    organization: 'GoalEarn International',
    role: 'Founder & Product Marketing Lead',
    period: 'Apr 2019 – Dec 2024',
    highlights: [
      'Built sales enablement for 8,500+ professional accounts and improved onboarding velocity by 30x.',
      'Increased quarterly revenue conversion by 57% and scaled organic acquisition 10x.',
      'Secured 20+ strategic partnerships.',
    ],
  },
  {
    id: 'poolinic-nimoengine',
    organization: 'Poolinic & Nimoengine',
    role: 'Founder & Technical Project Manager',
    period: '2016 – Mar 2019',
    highlights: [
      'Raised $20K in seed funding, secured 10+ distribution partners, and achieved a 25% conversion improvement.',
      'Delivered 10+ client technology projects.',
    ],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'pmm-gtm',
    title: 'Product Marketing & GTM Strategy',
    summary: 'Sharp commercial positioning grounded in real buyer language and competitive clarity.',
    items: [
      'Technical product positioning',
      'Messaging and value propositions',
      'ICP and customer research',
      'Competitive intelligence',
      'Product launches',
      'B2B sales enablement',
    ],
  },
  {
    id: 'gtm-ai',
    title: 'GTM Engineering & AI Workflows',
    summary: 'Structured CRM enrichment, research automation, and human-reviewed AI workflows.',
    items: [
      'CRM architecture and enrichment',
      'Lead intelligence workflows',
      'AI-assisted research',
      'Workflow automation',
      'Human-in-the-loop systems',
      'Revenue operations',
    ],
  },
  {
    id: 'growth-voc',
    title: 'Growth & Customer Intelligence',
    summary: 'Connecting Voice of Customer, search diagnostics, and funnel analytics to growth.',
    items: [
      'Voice of Customer research',
      'Content strategy and SEO intelligence',
      'Funnel and conversion analysis',
      'Growth experimentation',
      'Marketing analytics',
      'Customer and competitor insights',
    ],
  },
];

export const FIT_COMPARISON = {
  goodFit: [
    'B2B SaaS or AI teams hiring a Senior/Technical PMM or GTM Engineer who can execute hands-on.',
    'Founders and agencies looking for focused fractional help on positioning, VoC intelligence, or CRM workflows.',
    'Products with technical depth that need clear messaging, structured research, and human-reviewed AI operations.',
    'Remote-first international teams overlapping with UTC+4 (Europe, UK, UAE, and US mornings).',
  ],
  notFit: [
    'High-volume, unverified cold-email blasting without human validation or ICP discipline.',
    'Pure paid-media buying roles disconnected from product positioning, CRM data, or customer research.',
    'Organizations expecting slide decks only without connecting strategy to operational execution.',
  ],
} as const;

export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Buyer & Signal Audit',
    description: 'Review CRM records, customer feedback, search performance, and competitor gaps.',
  },
  {
    step: '02',
    title: 'Positioning & ICP Clarity',
    description: 'Translate product capabilities into crisp messaging and structured qualification criteria.',
  },
  {
    step: '03',
    title: 'Workflow Architecture',
    description: 'Design practical, maintainable AI and CRM workflows around existing team tools.',
  },
  {
    step: '04',
    title: 'Human Review Gates',
    description: 'Embed validation checkpoints so outputs stay accurate, verifiable, and brand-safe.',
  },
  {
    step: '05',
    title: 'Launch & Handoff',
    description: 'Ship playbooks, documentation, and dashboards your sales and marketing teams can run.',
  },
];

export const TOOLING_TIERS = {
  handsOn: {
    label: 'Hands-on implementation',
    tools: [
      'Gemini',
      'Google AI Studio',
      'Google Sheets',
      'HubSpot',
      'Google Search Console',
      'Looker Studio',
      'Mixpanel',
    ],
  },
  workingFamiliarity: {
    label: 'Working & prototyping familiarity',
    tools: [
      'Salesforce',
      'Clay',
      'Apollo',
      'Hunter',
      'Python',
      'TypeScript',
      'React',
      'FastAPI',
      'PostgreSQL',
    ],
  },
} as const;

export const RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'asieh',
    author: 'Asieh Majlesi',
    title: 'Educator, YMCA of Southwestern New Brunswick',
    quote:
      'Farshad transforms initiatives into success stories rather than merely overseeing them. During our time at GoalEarn, Farshad was the mastermind behind 15 mentoring programs that left our KPIs in the dust.',
  },
  {
    id: 'hanna',
    author: 'Hanna Smarhunova',
    title: 'Principal Product Design Consultant, Toptal',
    quote:
      "He came prepared, asked focused questions about his portfolio and application approach... He's persistent and takes coaching seriously enough to act on it.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-roles',
    number: '01',
    question: 'Are you looking for full-time roles or fractional GTM projects?',
    answer:
      'I am open to both. My primary focus is joining an ambitious B2B SaaS or AI company as a GTM Engineer, Technical/AI Product Marketing Manager, or Senior PMM, while selectively taking on fractional GTM engineering and positioning sprints.',
  },
  {
    id: 'faq-timezone',
    number: '02',
    question: 'Where are you based and how does timezone overlap work?',
    answer:
      'I am based in Armenia (UTC+4), which provides seamless daily overlap across Europe, the UK, the UAE, and US East Coast morning hours for remote teams.',
  },
  {
    id: 'faq-projects',
    number: '03',
    question: 'Which featured projects are independent builds versus client work?',
    answer:
      'Every project is explicitly labeled with its provenance. The CRM Enrichment and VoC Content Intelligence workflows are independently built workflows tested with Google Sheets, Gemini, and Google Search Console; consulting engagements (Melcologistic, Interveasy, Rasad Sarmayeh, Matiloos) and founder initiatives (GoalEarn, Econer) are labeled separately.',
  },
  {
    id: 'faq-stack',
    number: '04',
    question: 'How hands-on are you with technical tools versus strategy?',
    answer:
      'With an MSc in Electrical Engineering and an MBA, I work across both layers: hands-on with Gemini, Google AI Studio, Google Sheets, HubSpot, Google Search Console, Looker Studio, and Mixpanel, alongside working prototyping familiarity in Python, TypeScript, React, FastAPI, PostgreSQL, Salesforce, Clay, Apollo, and Hunter.',
  },
  {
    id: 'faq-start',
    number: '05',
    question: 'What is the quickest way to start a conversation?',
    answer:
      'Select a topic in the contact section below to open a pre-addressed email to arab.m.farshad@gmail.com, or reach out directly on LinkedIn. I typically respond within one business day.',
  },
];

export const CONVERSATION_TOPICS: ConversationTopic[] = [
  'Full-time opportunity',
  'Fractional / Contract Project',
  'Agency Partnership',
  'Professional Conversation',
];
