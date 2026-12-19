import type { AssetName } from '@/components/asset'

// Single source for the five services (home, /services, /services/[slug], footer).
export const services: {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  short: string
  promise: string
  description: string
  asset: AssetName
  deliverables: [string, AssetName][]
  capabilities: [string, AssetName][]
}[] = [
  {
    slug: 'web-mobile-apps',
    title: 'Web & mobile apps',
    seoTitle: 'Web & Mobile App Development',
    seoDescription: 'Design and build modern web applications, mobile apps, customer portals and digital products with Visqora Technologies.',
    short: 'Ship the product your business needs without building a tech team from scratch.',
    asset: 'mobile-code',
    promise: 'Products that make your next big idea real.',
    description: 'From a focused MVP to a mature customer portal, we design and build software that fits the way your business actually works.',
    deliverables: [['Marketing websites and web apps', 'browser-text'], ['Admin panels and internal tools', 'cards'], ['Cross-platform mobile experiences', 'devices']],
    capabilities: [['Wireframes', 'set2/design-edit'], ['UX research', 'set2/ux'], ['UI design', 'set2/ui'], ['Brand systems', 'set2/palette'], ['Design systems', 'set2/stack-sparkle'], ['Customer portals', 'set2/users'], ['Admin panels', 'set2/browser'], ['E-commerce & POS', 'set2/storefront']],
  },
  {
    slug: 'ai-solutions',
    title: 'AI solutions',
    seoTitle: 'AI Development & Solutions',
    seoDescription: 'Build AI applications, chatbots, document intelligence and custom machine learning solutions with Visqora Technologies.',
    short: 'Give customers instant answers and put practical AI inside daily workflows.',
    asset: 'robot',
    promise: 'AI that does more than impress in a demo.',
    description: 'We connect practical AI to the places your team already works so it saves time, improves service and keeps learning.',
    deliverables: [['Chatbots and WhatsApp assistants', 'chat'], ['Document intelligence and extraction', 'docs-check'], ['Custom ML models and AI integrations', 'brain']],
    capabilities: [['Neural networks', 'set2/neural-net'], ['Multilingual AI', 'set2/translate'], ['Speech-to-text', 'set2/soundwave'], ['AI support agents', 'set2/support-agent'], ['Live chat', 'set2/chat-bubbles'], ['Document AI', 'set2/pdf'], ['Voice AI', 'set2/microphone'], ['Generative AI', 'sparkles']],
  },
  {
    slug: 'data-analytics',
    title: 'Data & analytics',
    seoTitle: 'Data Analytics & BI Solutions',
    seoDescription: 'Turn business data into reliable pipelines, KPI dashboards and automated reporting with Visqora Technologies.',
    short: 'Turn scattered spreadsheets and exports into one clear operational picture.',
    asset: 'laptop-chart',
    promise: 'A clearer picture of what moves your business.',
    description: 'Turn scattered data into decisions with reliable pipelines, useful dashboards and reporting that arrives when you need it.',
    deliverables: [['Data pipelines and integrations', 'data-lake'], ['KPI dashboards', 'pie-chart'], ['Reporting automation', 'monitor-pulse']],
    capabilities: [['Reports', 'set2/report'], ['Goals & KPIs', 'set2/target'], ['Growth analytics', 'set2/growth-chart'], ['Dashboards & BI', 'set2/search-analytics'], ['Excel & CSV workflows', 'set2/excel'], ['Docs & Word exports', 'set2/document'], ['PowerPoint decks', 'set2/powerpoint'], ['Inventory visibility', 'set2/package']],
  },
  {
    slug: 'automation',
    title: 'Workflow automation',
    seoTitle: 'Business & Workflow Automation',
    seoDescription: 'Reduce repetitive work with process automation, system integrations, scheduled jobs and alerts from Visqora Technologies.',
    short: 'Eliminate manual, repetitive handoffs across CRM, ERP, email and ops tools.',
    asset: 'gear',
    promise: 'Give your team back the hours that matter.',
    description: 'We map the busywork, connect the right tools and build dependable automations that keep your operation moving.',
    deliverables: [['Process automation', 'infinity'], ['Tool-to-tool integrations', 'cloud-network'], ['Scheduled jobs and alerts', 'toggle']],
    capabilities: [['Workflow sync', 'set2/sync'], ['Custom scripts', 'set2/code-gear'], ['Leads & contacts', 'set2/contact-card'], ['Approvals', 'set2/org-chart'], ['Tasks & checklists', 'set2/clipboard-check'], ['Alerts', 'set2/bell'], ['Email campaigns', 'set2/email'], ['Booking & scheduling', 'set2/calendar']],
  },
  {
    slug: 'backend-cloud',
    title: 'Backend, APIs & cloud',
    seoTitle: 'Backend API & Cloud Development',
    seoDescription: 'Build secure APIs, scalable data architecture and dependable cloud infrastructure with Visqora Technologies.',
    short: 'Secure APIs, clean data models and cloud infrastructure built to scale.',
    asset: 'server',
    promise: 'The infrastructure your product can grow on.',
    description: 'Secure APIs, thoughtful data models and cloud deployments that stay fast, maintainable and ready for what comes next.',
    deliverables: [['REST and GraphQL APIs', 'api-cloud'], ['Databases and data architecture', 'database'], ['Cloud deployment and DevOps', 'cloud-upload']],
    capabilities: [['Encryption', 'set2/shield-lock'], ['Biometric login', 'set2/fingerprint'], ['SSO & API keys', 'set2/key'], ['Privacy controls', 'set2/user-shield'], ['Roles & permissions', 'set2/hierarchy'], ['Webhooks', 'set2/share-nodes'], ['Microservices', 'set2/stack'], ['Performance tuning', 'set2/speedometer']],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)

// Slug-keyed views of the same data, used by the sitemap and the per-service OG image / JSON-LD.
export type ServiceSlug = (typeof services)[number]['slug']
export const serviceSlugs = services.map((s) => s.slug)
export const serviceDetails = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<string, (typeof services)[number]>

// Relocated from the homepage to /services so the homepage stays focused and non-repetitive.
export const solutions: [string, AssetName][] = [
  ['AI & machine learning', 'set2/ml-chip'], ['Generative AI', 'sparkles'], ['AI chatbots', 'set2/chat-dots'], ['Voice AI', 'set2/microphone'],
  ['Document AI', 'set2/pdf'], ['CRM', 'set2/crm'], ['ERP', 'set2/erp'], ['Sales funnels', 'set2/funnel'],
  ['E-commerce', 'set2/cart'], ['Payments & billing', 'set2/credit-card'], ['Online stores & POS', 'set2/storefront'], ['Logistics & delivery', 'set2/delivery-truck'],
  ['Inventory management', 'set2/package'], ['Websites', 'set2/website'], ['Mobile apps', 'set2/mobile-apps'], ['Dashboards & BI', 'set2/search-analytics'],
  ['Project & HR tools', 'set2/kanban'], ['Booking & scheduling', 'set2/calendar'], ['APIs & integrations', 'set2/plug'], ['Cloud & DevOps', 'set2/cloud-gear'],
]

export const featureGroups: [string, [string, AssetName][]][] = [
  ['AI & automation', [['Neural networks', 'set2/neural-net'], ['Multilingual AI', 'set2/translate'], ['Speech-to-text', 'set2/soundwave'], ['AI support agents', 'set2/support-agent'], ['Live chat', 'set2/chat-bubbles'], ['Workflow sync', 'set2/sync'], ['Custom scripts', 'set2/code-gear']]],
  ['Business operations', [['Leads & contacts', 'set2/contact-card'], ['Approvals', 'set2/org-chart'], ['Reports', 'set2/report'], ['Tasks & checklists', 'set2/clipboard-check'], ['Goals & KPIs', 'set2/target'], ['Alerts', 'set2/bell'], ['Location tracking', 'set2/map-pin']]],
  ['Marketing & growth', [['Email campaigns', 'set2/email'], ['Announcements', 'set2/megaphone'], ['Growth analytics', 'set2/growth-chart'], ['Loyalty & rewards', 'set2/badge-check'], ['Customer portals', 'set2/users']]],
  ['Design & UX', [['Wireframes', 'set2/design-edit'], ['UX research', 'set2/ux'], ['UI design', 'set2/ui'], ['Brand systems', 'set2/palette'], ['Design systems', 'set2/stack-sparkle'], ['Video & media', 'set2/video-camera'], ['Admin settings', 'set2/sliders']]],
  ['Security & access', [['Encryption', 'set2/shield-lock'], ['Biometric login', 'set2/fingerprint'], ['SSO & API keys', 'set2/key'], ['Privacy controls', 'set2/user-shield'], ['Roles & permissions', 'set2/hierarchy']]],
  ['Files & integrations', [['Docs', 'set2/document'], ['Excel', 'set2/excel'], ['PowerPoint', 'set2/powerpoint'], ['Word', 'set2/word'], ['Plugins', 'set2/puzzle'], ['Webhooks', 'set2/share-nodes'], ['Version control', 'set2/git'], ['Admin panels', 'set2/browser'], ['Microservices', 'set2/stack'], ['Packaged releases', 'set2/box'], ['Performance tuning', 'set2/speedometer']]],
]

// Industries we build for: shown on /services#industries, the page outbound emails link to.
export const industries: [string, AssetName, string][] = [
  ['Hotels & resorts', 'set2/calendar', 'Direct-booking websites and WhatsApp concierge that cut OTA commission.'],
  ['Restaurants & cafés', 'set2/storefront', 'Online ordering, table reservations, QR menus and loyalty apps.'],
  ['Clinics & wellness', 'set2/support-agent', 'Appointment booking, reminders and patient portals.'],
  ['Real estate', 'set2/map-pin', 'Listing sites with search, enquiry capture and a simple CRM.'],
  ['Education', 'tablet-check', 'Student and parent portals, fee collection and admissions automation.'],
  ['Retail & D2C', 'set2/cart', 'Online stores, inventory and order management, sales dashboards.'],
  ['Logistics & manufacturing', 'set2/delivery-truck', 'Internal tools, tracking dashboards and workflow automation.'],
  ['Startups & SaaS', 'rocket', 'MVPs, web and mobile apps, APIs and AI features.'],
]
