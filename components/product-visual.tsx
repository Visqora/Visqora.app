import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { projects } from '@/lib/projects'
import { Asset } from '@/components/asset'
import { TECH_LOGO } from '@/lib/tech'

type Project = (typeof projects)[number]

export function ProductVisual({ product }: { product: Project }) {
  return <div className="relative aspect-[16/10] overflow-hidden bg-[#eafafe]"><Image src={product.image} alt={`${product.title} screenshot`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" /></div>
}

// Whole card is the link (stretched ::after); the optional live-product link sits above it.
export function ProductCard({ product, heading: H = 'h2' }: { product: Project; heading?: 'h2' | 'h3' }) {
  return <article data-cursor="View" className="card group flex flex-col rounded-[2rem]">
    <ProductVisual product={product} />
    <div className="flex flex-1 flex-col border-t-2 border-[#0b1437]/10 p-7 sm:p-8">
      <div className="flex items-center justify-between gap-4"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#3b58ec]">{product.label}</p><span aria-hidden className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#0b1437] text-[#0b1437] transition duration-300 group-hover:-rotate-45 group-hover:bg-[#13b8e0]"><ArrowRight className="h-4 w-4" /></span></div>
      <H className="mt-3 text-3xl font-extrabold tracking-[-.045em] text-[#0b1437]"><Link href={`/work/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">{product.title}</Link></H>
      <p className="mt-3 leading-7 text-[#5b6478]">{product.summary}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">{product.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0b1437]/10 py-1 pl-2 pr-3 text-xs font-bold text-[#5b6478]">{TECH_LOGO[tag] && <Asset name={TECH_LOGO[tag]} className="h-5 w-5" />}{tag}</span>)}</div>
      {product.liveUrl && <a href={product.liveUrl} target="_blank" rel="noreferrer" className="relative z-10 mt-6 inline-flex w-fit items-center gap-1 text-sm font-bold text-[#168963] hover:underline">{product.label.startsWith('Concept') ? 'Concept site' : 'Live product'} <ArrowUpRight className="h-4 w-4" /></a>}
    </div>
  </article>
}
