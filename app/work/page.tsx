import { PageSchema } from '@/components/page-schema'
import { Button, CTA, SiteShell } from '@/components/site'
import { PageHero } from '@/app/pages'
import { ProjectScroll } from '@/components/project-scroll'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'Software Products & Concept Projects', description: 'Explore software and AI products designed and engineered by Visqora Technologies.', path: '/work' })

export default function Work() {
  return <SiteShell><PageSchema path="/work" name="Software Products & Concept Projects" type="CollectionPage" />
    <PageHero eyebrow="Products &amp; concepts" asset="rocket" title="Ideas we built *all the way through.*" text="Our own live AI and software products, plus clearly labelled concepts, with transparent breakdowns of what each one solves, how it was built and what it enables.">
      <Button href="/contact">Build yours with us</Button>
    </PageHero>
    <main className="border-y-2 border-[#0b1437]"><ProjectScroll /></main>
    <CTA title={'Have a product\nin mind?'} text="Bring us the problem. We will map it, design it and ship it the same way we built the products above." />
  </SiteShell>
}
