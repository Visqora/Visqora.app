import { PageSchema } from '@/components/page-schema'
import { AboutPage } from '@/app/pages'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'About Our Mumbai AI Product Studio', description: 'Meet Visqora Technologies and the principles behind our practical approach to software, AI and automation.', path: '/about' })

export default function Page() {
  return <><PageSchema path="/about" name="About Our Mumbai AI Product Studio" type="AboutPage" /><AboutPage /></>
}
