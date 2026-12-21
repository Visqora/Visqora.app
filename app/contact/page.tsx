import { PageSchema } from '@/components/page-schema'
import { ContactPage } from '@/app/pages'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'Contact Our Engineering Team', description: 'Start a conversation with Visqora Technologies about custom software, AI, analytics or workflow automation.', path: '/contact' })

export default function Page() {
  return <><PageSchema path="/contact" name="Contact Our Engineering Team" type="ContactPage" /><ContactPage /></>
}
