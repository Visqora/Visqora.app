'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'motion/react'
import { TextRotate, type TextRotateRef } from '@/components/ui/text-rotate'
import { projects } from '@/lib/projects'

// Scroll the screenshots on the left; the sticky title on the right rotates to the one in the middle of the viewport.
function Item({ project, onInView }: { project: (typeof projects)[number]; onInView: (inView: boolean) => void }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => onInView(isInView), [isInView, onInView])

  return <section ref={ref} className="flex h-svh items-center justify-center px-4">
    <Link href={`/work/${project.slug}`} className="relative block aspect-[16/10] w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#0b1437] shadow-[6px_6px_0_#13b8e0] transition hover:-translate-y-1">
      <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(min-width: 768px) 28rem, 50vw" className="object-cover object-top" />
    </Link>
  </section>
}

export function ProjectScroll() {
  const textRotateRef = useRef<TextRotateRef>(null)

  // Page scroll: the screenshots sit in normal flow on the left, the title column sticks beside them.
  return <div className="flex w-full bg-white text-[#0b1437]">
    <div className="w-1/2">
      {projects.map((project, index) => <Item key={project.slug} project={project} onInView={(inView) => { if (inView) textRotateRef.current?.jumpTo(index) }} />)}
    </div>
    <div className="w-1/2">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="w-full">
          <TextRotate
            ref={textRotateRef}
            texts={projects.map((p) => p.title)}
            mainClassName="w-full justify-center pt-2 text-2xl font-extrabold tracking-[-.045em] sm:text-5xl md:text-6xl"
            splitLevelClassName="overflow-hidden pb-2"
            staggerFrom="first"
            animatePresenceMode="wait"
            loop={false}
            auto={false}
            staggerDuration={0.005}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ type: 'spring', duration: 0.6, bounce: 0 }}
          />
        </div>
      </div>
    </div>
  </div>
}
