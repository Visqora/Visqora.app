import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/app/pages'
import { SiteShell } from '@/components/site'
import { JsonLd, breadcrumbsJsonLd } from '@/components/json-ld'
import { PageSchema } from '@/components/page-schema'
import { createPageMetadata, siteUrl } from '@/lib/metadata'
import { posts } from '@/lib/posts'

export const dynamicParams = false
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })) }

async function getPost({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  return posts.find(post => post.slug === slug) ?? notFound()
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>) {
  const { slug, title, description } = await getPost(props)
  const metadata = createPageMetadata({ title, description, path: '/blog/' + slug })
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const } }
}

export default async function Article(props: PageProps<'/blog/[slug]'>) {
  const { slug, title, description, steps, links } = await getPost(props)
  const path = '/blog/' + slug
  const url = siteUrl + path
  return <SiteShell><main><article>
    <PageSchema path={path} name={title} entity="article" />
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BlogPosting', '@id': url + '#article', url, headline: title, description,
        author: { '@id': siteUrl + '/#organization', '@type': 'Organization', name: 'Visqora Technologies' } },
      breadcrumbsJsonLd([{ name: 'Home', url: siteUrl + '/' }, { name: 'Engineering guides', url: siteUrl + '/blog' }, { name: title, url }]),
    ] }} />
    <PageHero asset={'line-chart'} eyebrow="Visqora Technologies" title={title} text={description} />
    <div className="mx-auto max-w-3xl px-5 py-16 leading-relaxed">
      {steps.map(([heading, body], i) => <section className="mb-10" key={heading}>
        <h2 className="mb-3 text-2xl font-bold">{i + 1}. {heading}</h2><p>{body}</p>
      </section>)}
      {[...links, ['/blog', 'All engineering guides']].map(([href, label]) =>
        <Link key={href} href={href} className="block py-2 text-[#3b58ec] underline">{label}</Link>)}
    </div>
  </article></main></SiteShell>
}
