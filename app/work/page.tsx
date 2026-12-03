import { CTA, SiteShell } from '@/components/site'
import { PageHero } from '@/app/pages'
import { ProjectScroll } from '@/components/project-scroll'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'Work', description: 'Explore software and AI products designed and engineered by Visqora Technologies.', path: '/work' })

export default function Work() {
  return <SiteShell>
    <PageHero eyebrow="Visqora Technologies products" asset="rocket" title="Ideas we built *all the way through.*" text="Products from Visqora Technologies, with clear explanations of what each one solves." />
    <main><ProjectScroll /></main>
    <CTA />
  </SiteShell>
}
