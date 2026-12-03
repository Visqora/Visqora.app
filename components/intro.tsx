'use client'

import { useEffect, useState } from 'react'
import { GlassRevealVisqora } from '@/components/ui/liquid-glass-logo-reveal'

// Liquid-glass logo reveal over the page on every full page load (client-side navigation keeps the layout
// mounted, so it doesn't replay between pages). Server-rendered so the page never flashes before it.
const REVEAL_MS = 3900 // reveal (3.5 s) + logo prep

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
  return <div className={`intro fixed inset-0 z-[200] bg-white transition-opacity duration-700 ${phase === 'leave' ? 'pointer-events-none opacity-0' : ''}`}>
    <GlassRevealVisqora className="h-full w-full" onClick={() => setPhase('leave')} />
  </div>
}
