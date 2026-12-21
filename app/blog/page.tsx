import Link from 'next/link'
import { PageHero } from '@/app/pages'
import { SiteShell } from '@/components/site'
import { PageSchema } from '@/components/page-schema'
import { createPageMetadata } from '@/lib/metadata'
import { posts } from '@/lib/posts'

const title = 'Engineering guides'
const description = 'Practical guides from Visqora Technologies on designing and testing business software.'
export const metadata = createPageMetadata({ title, description, path: '/blog' })

export default function Blog() {
  return <SiteShell><main>
    <PageSchema path="/blog" name={title} type="CollectionPage" />
    <PageHero asset={'antenna'} eyebrow="Visqora blog" title={title} text={description} />
    {posts.map(post => <article key={post.slug} className="mx-auto max-w-4xl px-5 py-16">
      <h2 className="mb-4 text-3xl font-bold"><Link href={'/blog/' + post.slug}>{post.title}</Link></h2>
      <p>{post.description}</p>
    </article>)}
  </main></SiteShell>
}
