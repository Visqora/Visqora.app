# Visqora search operations

## Search intent and editorial ownership

Use the following paths on https://www.visqora.app. Treat these as editorial targets. Measure actual queries and impressions in Search Console.

| Intent and queries | Primary path | Evidence to add next |
| --- | --- | --- |
| Visqora, Visqora AI, Visqora Technologies | / | Link independently published product demos |
| Mumbai team and founder verification | /about | Founder-authored engineering notes |
| Software development company Mumbai, custom software development India, ERP and CRM evaluation | /services | Custom versus packaged ERP decision guide |
| Custom AI solutions, generative AI, AI agent development company Mumbai or India | /services/ai-solutions | Show a failed tool call and the test that caught it |
| Web application development, mobile app development company | /services/web-mobile-apps | Compare offline requirements and release costs |
| AI automation services, business process and enterprise workflow automation | /services/automation | Document a handoff with approval and retry behavior |
| Backend development services and API integration | /services/backend-cloud | Startup architecture decisions under measured load |
| BI and reporting services | /services/data-analytics | Reconcile returns against D2C sales |
| Black Box agent debugging | /work/black-box | Reproducible trace |
| Provenyx npm dependency security | /work/provenyx | Annotated pull request |
| AtomQuest D2C ERP | /work/atomquest | Inventory reconciliation walkthrough |
| Veylora SKU profitability | /work/veylora | Worked margin example |

Keep product queries on product pages and consulting queries on services. Use /work for comparison, /contact for enquiries and /careers for applicants. Avoid city variants. Publish a separate guide only when there is original evidence and a distinct question.

## Release and monitoring

1. Deploy to production. Check the apex redirect, final www URL, HTTPS, robots.txt, sitemap.xml and social image responses through the CDN. Inspect a nonexistent URL and both concept demos for indexing behavior. Review host firewall logs for blocked public crawlers. Keep contact submissions protected server-side.
2. In Google Search Console add the visqora.app Domain property. Copy the supplied TXT record into apex DNS, verify and retain it. Submit https://www.visqora.app/sitemap.xml under Sitemaps. Use URL Inspection and Test live URL on each template. Compare declared and selected canonicals after crawling.
3. In Bing Webmaster Tools import the verified Search Console property, authorize access, select the domain and confirm the sitemap. Inspect representative URLs and review crawl errors.
4. Run the deployed URLs through validator.schema.org and search.google.com/test/rich-results. Check linked IDs, breadcrumbs and visible text. Do not add price, reviews or ratings to obtain eligibility. No FAQ rich result is targeted.
5. Enable Web Analytics in the Vercel project, redeploy and verify page views on client navigation in Analytics. Review privacy disclosures before enabling any extra tracking. For field performance review Search Console Core Web Vitals monthly and PageSpeed Insights mobile and desktop after releases. Track 75th percentile LCP, INP and CLS by template. Use DevTools Performance to inspect the intro, scroll animations and long tasks before changing motion.
6. Monthly, compare branded and service queries, indexed pages, landing pages and qualified enquiries. Prioritize crawl failures first, then pages with impressions and weak click-through. Seek independent product listings, founder talks and permissioned case studies with reproducible examples. Track referrals separately from mentions.

## Implementation audit and file inventory

Next.js 16.5.1 App Router statically renders public pages and prebuilds catalog slugs. Contact POST and detail image handlers remain dynamic. There are no public filter or pagination routes. Existing apex redirect, manifest, favicon, Vercel Analytics, real contact values and project indexing flags were retained.

- `app/layout.tsx` drops the inherited homepage canonical, redundant bot directives and global hero font preload. `app/page.tsx` loads Archivo locally, links founders to the organization and exposes the FAQ and guides.
- `app/pages.tsx` adds missing main landmarks and descriptive heading context. `app/about/page.tsx`, `app/contact/page.tsx` and `app/services/page.tsx` wrap existing client views in server pages with typed schema and specific titles.
- `app/careers/page.tsx` and `app/work/page.tsx` clarify intent and add page data. `app/privacy/page.tsx` and `app/terms/page.tsx` add page and breadcrumb data.
- `app/services/[slug]/page.tsx` links each page to its Service. `app/work/[slug]/page.tsx` distinguishes software from concepts and adds product purpose to titles.
- `lib/metadata.ts` supplies missing social images for pages without their own image file. `app/robots.ts` excludes API crawling. `app/sitemap.ts` includes guides and normalizes the root URL.
- `components/page-schema.tsx` supplies shared linked page entities. `components/faq.tsx` renders 11 visible answers without FAQ markup. `public/llms.txt` provides an optional curated directory. Update it with catalog changes. It guarantees neither indexing nor citations. Public crawl access remains unchanged. Decide training permissions separately using [OpenAI crawler controls](https://platform.openai.com/docs/bots) and [Google crawler documentation](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers).
- `lib/posts.ts` holds the illustrative order test, with no client claims. `app/blog/page.tsx` lists guides. `app/blog/[slug]/page.tsx` generates articles, metadata and BlogPosting data.
- `components/project-scroll.tsx` fixes a 392px grid on a 375px viewport. `components/site.tsx` removes an unused mark function.
- `scripts/check-seo.py` runs a local production crawl. `SEO.md` records the audit and rollout. No files removed.

## Local verification

Run npm run build and start with node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3194. In a second terminal run python scripts/check-seo.py with Python Playwright and Chrome installed. The script uses JavaScript-disabled Chrome to inspect initial HTML.

Production build passed (28 generated outputs), npm run typecheck passed, node scripts/check-assets.mjs passed (130 icons), standalone Oxlint passed on app, components and lib. No package lint or test scripts were defined. XML parsed with 20 unique URLs. All returned 200 with matching canonicals, unique titles and descriptions, one main and H1, parseable JSON-LD graphs and social metadata. All 12 social image URLs returned images. All sitemap paths had inbound links. Both intentional noindex pages and four missing-route 404s passed. Robots and llms.txt served locally. No horizontal overflow at 375px, plus six JavaScript-enabled checks at 360px. This does not measure field performance or validate rich result eligibility.

The four product destinations and both social profiles responded. Veylora returned 403 to a scripted request and 200 in Chrome. Review its host rules if automated access is intended. External status checks do not establish profile ownership.

## Priorities

- Critical before release — review the new guide and FAQ, verify live host redirects and indexability after deployment.
- High — submit sitemap, inspect live structured data and confirm analytics events using the checklist above.
- Medium — measure field performance, audit mobile interactions on real devices and investigate Veylora crawler access.
- Long term — publish reproducible engineering examples and earn independent references. Avoid unsupported ranking or citation claims.
