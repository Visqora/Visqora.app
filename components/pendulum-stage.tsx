'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Asset, type AssetName } from '@/components/asset'

export type HeroMode = {
  id: string
  badgeIcon?: AssetName // icon on the swinging tile instead of the Visqora emblem
  primaryBg: string
  primaryText: string
  primaryHeadline: string // the question, "\n" for line breaks
  secondaryBg: string
  secondaryText: string
  secondaryHeadline: string // the answer
  footerLeft: string
  footerRight: string
  ctaLabel: string
  ctaHref: string
}

// Site palette: navy #0b1437 · deep navy #111d57 · cyan #13b8e0 · royal #3b58ec · ice #b9f0fb · white.
export const HERO_MODES: HeroMode[] = [
  { id: 'automation', primaryBg: '#13b8e0', primaryText: '#0b1437', primaryHeadline: 'Buried in\nbusywork?', secondaryBg: '#0b1437', secondaryText: '#13b8e0', secondaryHeadline: 'Automated.\nDone.', footerLeft: 'Process automation · Integrations', footerRight: 'Hours back, every week', ctaLabel: 'Automate a workflow', ctaHref: '/services/automation' },
  { id: 'ai', primaryBg: '#ffffff', primaryText: '#3b58ec', primaryHeadline: 'Customers\nwaiting?', secondaryBg: '#3b58ec', secondaryText: '#ffffff', secondaryHeadline: 'AI answers.\n24/7.', footerLeft: 'Chatbots · Document AI · Custom models', footerRight: 'Useful AI, not a demo', ctaLabel: 'Explore AI solutions', ctaHref: '/services/ai-solutions' },
  { id: 'software', primaryBg: '#b9f0fb', primaryText: '#0b1437', primaryHeadline: 'No tech\nteam?', secondaryBg: '#111d57', secondaryText: '#ffffff', secondaryHeadline: 'We are\none.', footerLeft: 'Web apps · Mobile · APIs & cloud', footerRight: 'From MVP to launch day', ctaLabel: 'Book a free consultation', ctaHref: '/contact' },
  { id: 'data', primaryBg: '#ffffff', primaryText: '#0b1437', primaryHeadline: 'Data\neverywhere?', secondaryBg: '#0b1437', secondaryText: '#b9f0fb', secondaryHeadline: 'One clear\nview.', footerLeft: 'Pipelines · Dashboards · Reporting', footerRight: 'Decisions, not spreadsheets', ctaLabel: 'See data & analytics', ctaHref: '/services/data-analytics' },
]

// Question → answer for every topic, looping.
const SCENES = HERO_MODES.flatMap((m, mode) => [
  { mode, bg: m.primaryBg, text: m.primaryText, headline: m.primaryHeadline, answer: false },
  { mode, bg: m.secondaryBg, text: m.secondaryText, headline: m.secondaryHeadline, answer: true },
])

// Tuning knobs (all fractions of the hero's height/width):
// pivot = how far above the top edge the (unseen) pivot hangs, bob = tile height on screen,
// reach = how close to each side edge the tile travels, period = seconds for a full there-and-back swing,
// dwell = how long it lingers at each end (0 = pure sine, higher = longer pause, faster crossing).
const P = { pivot: 1.4, bob: .66, reach: .07, period: 5.6, dwell: 1.4 }

// Pendulum wipe, as in the reference: a very long pendulum whose pivot is far above the viewport, so only the lower cord
// and the tile are visible and the tile sweeps almost flat across the screen. Left of the cord shows one scene, right of
// it the other. The swing is a closed-form function of time (no simulation), so it is perfectly smooth; the only React
// updates happen at the ends of each swing, when the scene hidden behind the far edge is swapped for the next one.
export function PendulumStage() {
  const stage = useRef<HTMLDivElement>(null)
  const layerR = useRef<HTMLDivElement>(null)
  const cord = useRef<SVGLineElement>(null)
  const cordCore = useRef<SVGLineElement>(null)
  const cordShadow = useRef<SVGLineElement>(null)
  const tile = useRef<HTMLDivElement>(null)
  const tileShadow = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const sizeRef = useRef(size)
  sizeRef.current = size
  const [on, setOn] = useState(false)
  // left/right = scene shown on each side of the cord; seq = latest scene queued (drives the tile and live region).
  const [view, setView] = useState({ left: 0, right: 1, seq: 1 })
  const viewRef = useRef(view)
  viewRef.current = view
  const clock = useRef(0) // seconds since the first right-hand extreme

  // Angle of the cord at time t (rad, + = tile to the right). Starts parked right, so the left scene is showing.
  const amp = () => { const { w, h } = sizeRef.current; return Math.asin(Math.min((.5 - P.reach) * w / ((P.pivot + P.bob) * h), .95)) || 1 }
  const angle = (t: number) => amp() * Math.tanh(P.dwell * Math.cos(2 * Math.PI * t / P.period)) / Math.tanh(P.dwell)

  const draw = (a: number) => {
    const { w, h } = sizeRef.current
    if (!w || !layerR.current) return
    const px = w / 2, py = -P.pivot * h, L = (P.pivot + P.bob) * h
    const bx = px + Math.sin(a) * L, by = py + Math.cos(a) * L, k = Math.tan(a)
    const top = px - k * py // where the cord crosses the top edge
    for (const l of [cord.current, cordCore.current]) { l?.setAttribute('x1', String(top)); l?.setAttribute('x2', String(bx)); l?.setAttribute('y2', String(by)) }
    const hang = `rotate(${-a}rad)`, n = a / amp() // n: -1 (far left) … 1 (far right)
    if (tile.current) { tile.current.style.transform = `translate(${bx}px, ${by}px) ${hang}`; tile.current.style.setProperty('--glare', `${50 - n * 55}%`) }
    // Cast shadow: light from the upper left, so it falls down-right, and stretches further as the tile swings away from the light.
    // Kept small so the shadow cord hugs the real one instead of reading as a second, misaligned thread.
    const sx = 6 + n * 4, sy = 10
    if (tileShadow.current) tileShadow.current.style.transform = `translate(${bx + sx}px, ${by + sy}px) ${hang}`
    cordShadow.current?.setAttribute('x1', String(top + sx * .4)); cordShadow.current?.setAttribute('x2', String(bx + sx)); cordShadow.current?.setAttribute('y2', String(by + sy))
    layerR.current.style.clipPath = `polygon(${top}px 0, 100% 0, 100% 100%, ${px + k * (h - py)}px 100%)`
  }

  useEffect(() => {
    const el = stage.current!
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    const id = requestAnimationFrame(() => setOn(true))
    return () => { ro.disconnect(); cancelAnimationFrame(id) }
  }, [])

  useEffect(() => { draw(reduced() ? angle(0) : angle(clock.current)) }, [size]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduced()) return
    let raf = 0, last = performance.now()
    const half = P.period / 2
    const tick = (now: number) => {
      // Accumulate clamped frame time so a backgrounded tab resumes mid-swing instead of jumping.
      const prev = clock.current
      clock.current += Math.min((now - last) / 1000, 1 / 20)
      last = now
      // Passed an end of the swing: the side now hidden behind the far edge gets the next scene.
      const m = Math.floor(clock.current / half)
      if (m > Math.floor(prev / half)) {
        const v = viewRef.current, seq = (v.seq + 1) % SCENES.length
        setView(m % 2 ? { ...v, left: seq, seq } : { ...v, right: seq, seq })
      }
      draw(angle(clock.current))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const fade = `transition-opacity duration-1000 ${on ? 'opacity-100' : 'opacity-0'}`
  const active = SCENES[view.seq], shownMode = HERO_MODES[active.mode]

  return <div ref={stage} className="absolute inset-0">
    <p className="sr-only" aria-live="polite">{active.headline.replace('\n', ' ')}</p>

    <Scene i={view.left} fade={fade} />
    <Scene i={view.right} fade={fade} layerRef={layerR} />

    {/* Shadows sit on the "wall" (multiplied into whatever scene is behind), under the cord and tile. */}
    <div ref={tileShadow} aria-hidden className={`pointer-events-none absolute left-0 top-0 origin-top-left mix-blend-multiply ${fade}`}>
      <div className="absolute left-0 top-0 h-16 w-16 -translate-x-1/2 rounded-[22%] bg-[#050a22]/45 blur-[10px] sm:h-20 sm:w-20" />
    </div>
    <svg aria-hidden width={size.w} height={size.h} className={`pointer-events-none absolute inset-0 overflow-visible ${fade}`}>
      <line ref={cordShadow} y1={0} stroke="#050a22" strokeOpacity={.18} strokeWidth={2} className="mix-blend-multiply" />
      {/* Two-tone cord: navy edge for light scenes, ice core for navy ones, so it reads on every background. */}
      <line ref={cord} y1={0} stroke="#0b1437" strokeWidth={3.5} strokeLinecap="round" />
      <line ref={cordCore} y1={0} stroke="#b9f0fb" strokeWidth={1.25} strokeLinecap="round" />
    </svg>
    <div ref={tile} aria-hidden className={`pointer-events-none absolute left-0 top-0 origin-top-left ${fade}`} style={{ transform: `translate(${size.w / 2}px, ${P.bob * size.h}px)` }}>
      {/* Bevelled glossy tile: gradient body, lit top edge, dark lower lip, a glare band that slides with the swing (--glare). */}
      <div className="absolute left-0 top-0 grid h-16 w-16 -translate-x-1/2 place-items-center overflow-hidden rounded-[22%] bg-[linear-gradient(150deg,#ffffff_0%,#f1fbfe_45%,#cdeef8_100%)] shadow-[0_6px_10px_rgba(5,10,34,.35),inset_0_1.5px_0_rgba(255,255,255,.9),inset_0_-5px_0_rgba(11,20,55,.16),inset_0_0_0_1.5px_rgba(11,20,55,.85)] sm:h-20 sm:w-20">
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgba(255,255,255,.32)_48%,rgba(185,240,251,.12)_54%,transparent_64%)] bg-[length:260%_100%] [background-position:var(--glare,50%)_0]" />
        <span className="pointer-events-none absolute inset-x-[10%] top-[6%] h-[38%] rounded-t-[40%] rounded-b-[60%] bg-gradient-to-b from-white/18 to-transparent" />
        {shownMode.badgeIcon ? <Asset name={shownMode.badgeIcon} className="relative h-10 w-10 sm:h-12 sm:w-12" /> : <Image src="/visqora-emblem-hd.png" alt="" width={874} height={672} priority className="relative -mt-0.5 h-auto w-[80%] drop-shadow-[0_1px_1px_rgba(11,20,55,.25)]" />}
      </div>
      {/* Metal eyelet the cord ties into (outside the tile's overflow clip). */}
      <i className="absolute -top-1.5 left-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#b9c6dc_35%,#5a6a8c_70%,#2a3557_100%)] shadow-[0_1px_2px_rgba(0,0,0,.5)]"><i className="absolute inset-[3.5px] rounded-full bg-[#050a22]" /></i>
    </div>

  </div>
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Questions shout in Archivo Expanded Black; answers reply in the site's Instrument Serif italic accent.
const QUESTION = 'font-[family-name:var(--font-display)] [font-stretch:125%] text-[clamp(34px,min(8.4vw,14svh),150px)] font-black uppercase leading-[.92] tracking-[-.035em]'
const ANSWER = 'font-accent text-[clamp(60px,min(14vw,22svh),250px)] leading-[.86] !tracking-[-.035em]'

// One full-bleed scene: centred headline, then a small caps line and an inverse pill CTA at the bottom.
// Colours crossfade and the headline fades when a scene is swapped in, so a swap at the edge sliver never pops.
function Scene({ i, fade, layerRef }: { i: number; fade: string; layerRef?: React.RefObject<HTMLDivElement | null> }) {
  const s = SCENES[i], m = HERO_MODES[s.mode]
  return <div ref={layerRef} className="absolute inset-0 grid place-items-center px-5 pb-[14svh] pt-[6svh] transition-colors duration-700" style={{ background: s.bg, color: s.text }}>
    <p key={i} aria-hidden className={`whitespace-pre-line text-center animate-in fade-in duration-700 ${s.answer ? ANSWER : QUESTION} ${fade}`}>{s.headline}</p>
    <div className={`absolute inset-x-5 bottom-6 flex flex-col items-center gap-2.5 text-center ${fade}`}>
      <p className="font-mono text-[10px] font-bold uppercase tracking-[.2em] sm:text-[11px]">{m.footerLeft} · {m.footerRight}</p>
      <Link href={m.ctaHref} className="group inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-[translate,background-color,color] duration-700 hover:-translate-y-0.5" style={{ background: s.text, color: s.bg }}>{m.ctaLabel}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></Link>
    </div>
  </div>
}
