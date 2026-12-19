'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { GlassRevealVisqora } from '@/components/ui/liquid-glass-logo-reveal'

// Liquid-glass logo reveal over the page on every full page load (client-side navigation keeps the layout
// mounted, so it doesn't replay between pages). Server-rendered so the page never flashes before it.
// Timeline: the glass forms and bends the emblem (0–2.4 s), lets go as the wordmark rises (2.3 s+), then fades.
const REVEAL_MS = 4600
export function Intro() {
  const [phase, setPhase] = useState<'show' | 'leave' | 'gone'>('show')

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setPhase('gone')
    const t = setTimeout(() => setPhase('leave'), REVEAL_MS)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (phase !== 'leave') return
    const t = setTimeout(() => setPhase('gone'), 700)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'gone') return null
  return <div onClick={() => setPhase('leave')} className={`intro fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-white transition-[opacity,transform] duration-700 ${phase === 'leave' ? 'pointer-events-none scale-[1.03] opacity-0' : ''}`}>
    {/* Brand backdrop: the hero grid and two slow-drifting glows. */}
    <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(11,20,55,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(11,20,55,.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_10%,transparent_75%)]" />
    <div aria-hidden className="pointer-events-none absolute -left-[10%] top-[8%] h-[46vmax] w-[46vmax] animate-[intro-drift_9s_ease-in-out_infinite] rounded-full bg-[#13b8e0]/25 blur-[90px]" />
    <div aria-hidden className="pointer-events-none absolute -right-[12%] bottom-[2%] h-[50vmax] w-[50vmax] animate-[intro-drift_11s_ease-in-out_infinite_reverse] rounded-full bg-[#3b58ec]/20 blur-[100px]" />

    {/* The canvas paints white; its edges are masked so it melts into the backdrop like a spotlight. */}
    <div className="relative h-[min(80vw,460px)] w-[min(80vw,460px)] [mask-image:radial-gradient(closest-side,#000_70%,transparent)]">
      <GlassRevealVisqora className="h-full w-full" />
    </div>
    <Image src="/visqora-wordmark.png" alt="" aria-hidden width={410} height={115} sizes="(max-width: 575px) 80vw, 360px" className="relative -mt-6 h-auto w-[min(80vw,360px)] animate-[intro-rise_.7s_cubic-bezier(.2,.8,.2,1)_both] [animation-delay:2.3s]" />

    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-[#0b1437]/5"><div className="h-full origin-left animate-[intro-progress_linear_both] bg-gradient-to-r from-[#13b8e0] to-[#3b58ec]" style={{ animationDuration: `${REVEAL_MS}ms` }} /></div>
    <p className="absolute bottom-5 right-6 animate-[intro-fade_.6s_ease-out_both] text-[11px] font-semibold uppercase tracking-[.2em] text-[#0b1437]/40 [animation-delay:1s]">Click to skip</p>
  </div>
}
