import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { TestimonialGlobe } from '@/components/ui/testimonial-globe'
import { reviews, sampleReviews } from '@/lib/reviews'

// Client reviews on a spinning globe. Renders nothing in production until lib/reviews.ts has real reviews;
// in development it falls back to the component's fictional samples so the section can be previewed.
export function Reviews() {
  const items = reviews.length ? reviews : process.env.NODE_ENV === 'development' ? sampleReviews : []
  if (!items.length) return null
  return <div id="reviews" className="scroll-mt-20 border-t-2 border-[#0b1437]/10 bg-white">
    <TestimonialGlobe
      items={items}
      eyebrow="Client reviews"
      heading="What clients say, from where they say it."
      autoplay
      interval={3500}
      className="mx-auto max-w-7xl px-5 py-24 lg:px-8 [&_h2]:font-extrabold [&_h2]:tracking-[-.045em]"
      action={<Link href="/contact" className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-[#0b1437] bg-[#3b58ec] px-5 text-sm font-bold text-white shadow-[3px_3px_0_#0b1437] transition hover:-translate-y-0.5">Start your project <ArrowRight className="h-4 w-4" /></Link>}
    />
  </div>
}
