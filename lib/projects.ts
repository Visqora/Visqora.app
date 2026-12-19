export type ProjectKind = 'product' | 'case-study' | 'concept'
export type ProjectStatus = 'live' | 'active-dev' | 'concept'

export type Project = {
  slug: string
  title: string
  label: string
  kind: ProjectKind
  status: ProjectStatus
  noindex?: boolean
  summary: string
  problem: string
  solution: string
  tags: string[]
  liveUrl?: string
  image: string
  accent: 'orange' | 'cyan'
  outcomes: string[]
}

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live product',
  'active-dev': 'Active development',
  concept: 'Concept',
}

export const projects: Project[] = [
  {
    slug: 'black-box',
    title: 'Black Box',
    label: 'AI agent failure intelligence',
    kind: 'product',
    status: 'live',
    summary: 'A flight recorder for AI agents that finds the step responsible for a failure, proves the diagnosis and verifies a focused repair.',
    problem: 'When an AI agent produces a wrong answer, ordinary traces show what happened but leave teams debugging backward from the final response. The responsible step can be buried inside retrieval, planning, tool calls or synthesis.',
    solution: 'Black Box records each execution step, ranks likely causes from trace evidence and tests them through counterfactual replay. Its repair flow re-executes only affected steps, preserving trusted work and making the diagnosis inspectable.',
    tags: ['Python', 'FastAPI', 'React', 'Machine learning'],
    accent: 'orange',
    image: '/projects/blackbox.png',
    liveUrl: 'https://blackbox-five-alpha.vercel.app/?ws=nimbu',
    outcomes: ['Step-level execution traces', 'Evidence-backed failure diagnosis', 'Counterfactual replay and verified repair'],
  },
  {
    slug: 'provenyx',
    title: 'Provenyx',
    label: 'Software supply-chain security',
    kind: 'product',
    status: 'live',
    summary: 'Explainable dependency security for npm projects, available in VS Code, on the web and inside pull requests.',
    problem: 'A routine lockfile update can introduce hundreds of transitive changes. Developers need to know what changed, how a package reaches their application and whether a release matches what their team approved.',
    solution: 'Provenyx analyses package-lock files without installing or running packages. It combines evidence-backed detection rules, dependency paths, OSV checks and release verification in a VS Code extension, web dashboard and pull-request trust gate.',
    tags: ['Next.js', 'FastAPI', 'VS Code', 'Solidity'],
    liveUrl: 'https://provenyx.vercel.app/',
    accent: 'cyan',
    image: '/projects/provenyx.png',
    outcomes: ['Safe lockfile analysis with explicit consent', 'Interactive dependency paths and evidence', 'Pull-request checks and release verification'],
  },
  {
    slug: 'atomquest',
    title: 'AtomQuest',
    label: 'AI-native ERP for D2C brands',
    kind: 'product',
    status: 'live',
    summary: 'The AI-native ERP for e-commerce and D2C brands: inventory, orders, purchasing, forecasting and an AI operator in one place.',
    problem: 'Growing D2C brands run on a storefront, a marketplace or two, a 3PL and spreadsheets. Each channel holds its own idea of inventory, reordering is gut feel, overselling creeps in as stock drifts, and legacy ERPs built for manufacturers take months to implement.',
    solution: 'AtomQuest gives brands one source of truth for stock, orders and purchasing, with an immutable movement ledger so on-hand stock is always explainable. Shopify orders sync in through verified webhooks, and an AI operator forecasts demand per SKU, suggests reorders and answers questions in plain English from the brand’s own data.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Machine learning'],
    accent: 'orange',
    image: '/projects/atomquest.png',
    liveUrl: 'https://atomstock-one.vercel.app/',
    outcomes: ['Multi-warehouse inventory with an immutable stock ledger', 'Orders, purchasing and Shopify sync in one console', 'AI demand forecasts, reorder suggestions and plain-English answers'],
  },
  {
    slug: 'veylora',
    title: 'Veylora',
    label: 'Profit intelligence for D2C brands',
    kind: 'product',
    status: 'live',
    summary: 'Profit intelligence for Indian D2C and marketplace brands: the true margin of every SKU after product cost, fees, shipping and returns, with the leaks to fix first.',
    problem: 'Brands selling across Shopify, Amazon, Flipkart, Myntra and Meesho see revenue grow while profit quietly disappears. Channel fees differ by category, returns pay shipping both ways and earn nothing, and reconciling five exports in spreadsheets takes days each month.',
    solution: 'Veylora imports channel exports as they are, checks every row and never double-counts, then computes contribution margin per SKU and per channel. Loss-making products, rising fees and high-return SKUs become evidence-backed alerts traceable to the source order, and the platform stays read-only so it never changes a listing.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Azure'],
    accent: 'cyan',
    image: '/projects/veylora.png',
    liveUrl: 'https://veylora-7ik.pages.dev/',
    outcomes: ['Contribution margin per SKU and per marketplace', 'Margin-leak alerts traceable to source orders', 'Idempotent imports from any CSV or Excel export'],
  },
  {
    slug: 'hotel-booking-concept',
    title: 'Stayline',
    label: 'Concept · Hotel booking website',
    kind: 'concept',
    status: 'concept',
    summary: 'A concept direct-booking website for independent hotels and resorts: rooms, live availability, secure payment and a WhatsApp concierge.',
    problem: 'Independent hotels depend on online travel agencies for most bookings and pay 15–25% commission on each one. Their own websites are often slow on mobile, have no live availability and send guests away to a third-party booking page.',
    solution: 'A fast, mobile-first website with a built-in booking engine, room galleries, seasonal pricing and payment, plus a WhatsApp assistant that answers common guest questions and confirms reservations.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'WhatsApp API'],
    accent: 'cyan',
    image: '/projects/hotel-demo.svg',
    outcomes: ['Direct bookings without OTA commission', 'Live room availability and online payment', 'WhatsApp concierge for guest questions'],
  },
  {
    // Unsolicited concept for a real Pune brewpub; the page is noindexed and labelled "not the official site".
    slug: 'dorf-brewhouse-concept',
    title: 'Dorf Brewhouse',
    label: 'Concept · Restaurant & taproom website',
    kind: 'concept',
    status: 'concept',
    noindex: true,
    summary: 'A concept website for a craft beer taproom and kitchen in Baner, Pune: rich storytelling, a live tap list, menus and direct table booking with WhatsApp confirmation.',
    problem: 'Restaurants and taprooms often rely on Instagram and aggregator listings, with no site of their own that shows the room, the menu and what is on tap, and every table booking goes through a phone call or a third-party app.',
    solution: 'A fast, animated single-page site with a walk-through of the space, a tap list the team updates from a simple admin panel, food and cocktail menus, and a 20-second booking flow that confirms by WhatsApp and sends a reminder before the visit.',
    tags: ['HTML', 'CSS', 'GSAP', 'WhatsApp API'],
    accent: 'orange',
    image: '/projects/dorf-brewhouse.png',
    liveUrl: 'https://www.visqora.app/concepts/dorf-brewhouse.html',
    outcomes: ['Direct table bookings with WhatsApp confirmation', 'Tap list and menus the team can update', 'A brand story that turns visitors into guests'],
  },
]

export const flagshipProducts = projects.filter((project) => project.kind === 'product')
export const caseStudies = projects.filter((project) => project.kind === 'case-study')
export const conceptProjects = projects.filter((project) => project.kind === 'concept')

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
