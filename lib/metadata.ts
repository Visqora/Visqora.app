import type { Metadata } from 'next'

const siteUrl = 'https://www.visqora.app'

// Detail pages and home have their own file-based images.
export function createPageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const images = path === '/' || /^\/(work|services)\//.test(path)
    ? {}
    : { images: [{ url: '/opengraph-image', alt: 'Visqora Technologies' }] }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...images,
      title,
      description,
      url: path,
      siteName: 'Visqora Technologies',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      ...images,
      title,
      description,
    },
  }
}

export { siteUrl }