import { JsonLd, breadcrumbsJsonLd } from './json-ld'
import { siteUrl } from '@/lib/metadata'

export function PageSchema({ path, name, type = 'WebPage', entity }: {
  path: string
  name: string
  type?: string
  entity?: string
}) {
  const url = siteUrl + path
  const organization = { '@id': siteUrl + '/#organization', '@type': 'Organization', name: 'Visqora Technologies' }
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': url + '#page', '@type': type, name, url,
        isPartOf: { '@id': siteUrl + '/#website' },
        publisher: organization,
        ...(entity ? { mainEntity: { '@id': url + '#' + entity } } : { about: organization }),
      },
      ...(!entity && path !== '/' ? [breadcrumbsJsonLd([{ name: 'Home', url: siteUrl + '/' }, { name, url }])] : []),
    ],
  }} />
}
