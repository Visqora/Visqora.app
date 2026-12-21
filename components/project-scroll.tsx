'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { TextRotate, type TextRotateRef } from '@/components/ui/text-rotate'
import { Asset } from '@/components/asset'
import { Button } from '@/components/site'
import { TECH_LOGO } from '@/lib/tech'
import { projects, statusLabel, type Project } from '@/lib/projects'

const TINT = { orange: 'from-[#fff7ec] to-[#ffe1c2]', cyan: 'from-[#eefbfc] to-[#dbe7ff]' }
const host = (p: Project) => (p.liveUrl ? new URL(p.liveUrl).host : `${p.slug}.visqora.app`)

const Tags = ({ project, light = false }: { project: Project; light?: boolean }) => <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className={`inline-flex items-center gap-1.5 rounded-full border-2 py-1 pl-2 pr-3 text-xs font-bold ${light ? 'border-white/15 text-white/70' : 'border-[#0b1437]/10 bg-white text-[#5b6478]'}`}>{TECH_LOGO[tag] && <Asset name={TECH_LOGO[tag]} className="h-5 w-5" />}{tag}</span>)}</div>

const Live = ({ project }: { project: Project }) => project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-[#168963] hover:underline">{project.label.startsWith('Concept') ? 'Concept site' : 'Live product'} <ArrowUpRight className="h-4 w-4" /></a> : null

// Screenshot in a browser frame on a tinted panel. Inactive frames sit back and dim; the one in the middle of the viewport comes forward.
function Frame({ project, index, active }: { project: Project; index: number; active: boolean }) {
  return <div className={`relative w-full max-w-2xl transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${active ? 'scale-100 opacity-100' : 'lg:scale-[.93] lg:opacity-40'}`}>
    <div className={`relative overflow-hidden rounded-[2rem] border-2 border-[#0b1437] bg-gradient-to-br px-5 pt-12 shadow-[10px_10px_0_#0b1437] sm:px-8 sm:pt-14 ${TINT[project.accent]}`}>
      <span aria-hidden className="absolute -top-5 right-4 font-heading text-[140px] font-extrabold leading-none tracking-[-.08em] text-[#0b1437]/[.07] sm:text-[180px]">0{index + 1}</span>
      <Link href={`/work/${project.slug}`} data-cursor="View" aria-label={`${project.title} case study`} className="group relative block overflow-hidden rounded-t-2xl border-2 border-b-0 border-[#0b1437] bg-white shadow-[6px_6px_0_#13b8e0] transition duration-500 hover:-translate-y-2">
        <div className="flex items-center gap-2 border-b-2 border-[#0b1437]/10 bg-[#f6fbfd] px-3 py-2">
          <span aria-hidden className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="block h-2.5 w-2.5 rounded-full border border-[#0b1437]/20" style={{ background: c }} />)}</span>
          <span className="ml-2 flex-1 truncate rounded-md border border-[#0b1437]/10 bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#5b6478]">{host(project)}</span>
        </div>
        <div className="relative aspect-[16/10] bg-[#eafafe]"><Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.02]" /></div>
      </Link>
    </div>
  </div>
}

function Item({ project, index, active, onActive }: { project: Project; index: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => { if (inView) onActive(index) }, [inView, index, onActive])

  return <section ref={ref} id={project.slug} className="flex min-h-[80svh] flex-col items-center justify-center px-5 py-10 lg:min-h-svh lg:py-0">
    <Frame project={project} index={index} active={active} />
    <div className="mt-8 w-full max-w-2xl lg:hidden">
      <p className="text-xs font-bold uppercase tracking-[.22em] text-[#3b58ec]">{statusLabel[project.status]} · {project.label.replace(/^Concept\s*·\s*/i, '')}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-[-.045em] text-[#0b1437]">{project.title}</h2>
      <p className="mt-3 leading-7 text-[#5b6478]">{project.summary}</p>
      <div className="mt-5"><Tags project={project} /></div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><Button href={`/work/${project.slug}`} variant="secondary">Read the case study</Button><Live project={project} /></div>
    </div>
  </section>
}

const swap = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: .3, ease: [.2, .8, .2, 1] as const } }
// Copy lands just after the title's exit so heading and body finish together (title: .3s out, .3s + character stagger in).
const swapCopy = { ...swap, transition: { ...swap.transition, delay: .15 } }

// Screenshots scroll on the left; the right column sticks and rotates its title, copy and links to whichever product is centred in the viewport.
export function ProjectScroll() {
  const [active, setActive] = useState(0)
  const rotate = useRef<TextRotateRef>(null)
  const onActive = useCallback((i: number) => { setActive(i); rotate.current?.jumpTo(i) }, [])
  const current = projects[active]

  return <div className="grid grid-cols-1 bg-white text-[#0b1437] lg:grid-cols-2">
    <div className="relative lg:border-r-2 lg:border-[#0b1437]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#f6fbfd] [background-image:linear-gradient(rgba(11,20,55,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(11,20,55,.05)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="relative">{projects.map((project, i) => <Item key={project.slug} project={project} index={i} active={active === i} onActive={onActive} />)}</div>
    </div>

    <div className="hidden lg:block">
      <div className="sticky top-0 flex h-svh flex-col justify-center px-12 xl:px-20">
        <div className="flex items-center gap-4">
          <p className="font-mono text-xs font-bold text-[#13b8e0]">0{active + 1} / 0{projects.length}</p>
          <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Products">{projects.map((p, i) => <button key={p.slug} role="tab" aria-selected={active === i} aria-label={p.title} onClick={() => document.getElementById(p.slug)?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-[#13b8e0]' : 'bg-[#0b1437]/10 hover:bg-[#0b1437]/25'}`} />)}</div>
        </div>
        <AnimatePresence mode="wait"><motion.p key={current.slug} {...swap} className="mt-10 text-xs font-bold uppercase tracking-[.22em] text-[#3b58ec]">{statusLabel[current.status]} · {current.label.replace(/^Concept\s*·\s*/i, '')}</motion.p></AnimatePresence>
        <TextRotate ref={rotate} texts={projects.map((p) => p.title)} mainClassName="mt-4 text-6xl font-extrabold leading-[.95] tracking-[-.055em] xl:text-7xl" splitLevelClassName="overflow-hidden pb-2" staggerFrom="first" staggerDuration={0.015} animatePresenceMode="wait" loop={false} auto={false} initial={{ opacity: 0, y: '100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '-100%' }} transition={{ type: 'spring', duration: .3, bounce: 0 }} />
        <AnimatePresence mode="wait">
          <motion.div key={current.slug} {...swapCopy} className="mt-7">
            <p className="max-w-md text-lg leading-8 text-[#5b6478]">{current.summary}</p>
            <div className="mt-6"><Tags project={current} /></div>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"><Button href={`/work/${current.slug}`}>Read the case study</Button><Live project={current} /></div>
          </motion.div>
        </AnimatePresence>
        <p aria-hidden className={`mt-16 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#0b1437]/40 transition-opacity duration-500 ${active === projects.length - 1 ? 'opacity-0' : ''}`}><ArrowRight className="h-3.5 w-3.5 rotate-90" /> Scroll to explore</p>
      </div>
    </div>
  </div>
}
