import { PageSchema } from '@/components/page-schema'
import { ServicesPage } from '@/app/pages'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'Custom Software & AI Services in Mumbai', description: 'Explore Visqora Technologies services across web and mobile apps, AI, data analytics, automation, APIs and cloud engineering.', path: '/services' })

export default function Page() {
  return <><PageSchema path="/services" name="Custom Software & AI Services in Mumbai" type="CollectionPage" /><ServicesPage /></>
}
