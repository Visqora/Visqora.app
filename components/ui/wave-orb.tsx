'use client'

import { useEffect, useRef } from 'react'

// Chrome sphere hovering above an animated bar-wave field (adapted from the NeuralNova visual).
// Pauses off-screen via IntersectionObserver and renders a static frame under prefers-reduced-motion.
export function WaveOrb({ className = '', showStem = true }: { className?: string; showStem?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const W = 300
    const H = 190
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = W * dpr
    cv.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const cols = 44
    const rows = 16

    function draw(t: number) {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)

      // Bars, back rows first
      for (let r = rows - 1; r >= 0; r--) {
        const depth = r / (rows - 1)
        const y0 = 150 - depth * 52
        const spread = 1 - depth * 0.35
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1) - 0.5
          const x = 150 + u * 280 * spread
          const ph = u * 7 + depth * 4 + t * 1.6
          const hgt =
            6 +
            (Math.sin(ph) * 0.5 + 0.5) * 22 * (1 - depth * 0.5) +
            Math.max(0, 14 - Math.hypot(u * 280 * spread, (depth - 0.45) * 120) * 0.25)
          const w = 4.2 * spread
          const blue = Math.max(0, Math.min(1, (u + 0.15) * 1.6 + Math.sin(ph) * 0.25)) * (1 - depth * 0.6)
          const g = ctx.createLinearGradient(0, y0 - hgt, 0, y0)
          g.addColorStop(0, `rgb(${255 - blue * 200},${255 - blue * 170},${255 - blue * 20})`)
          g.addColorStop(1, `rgb(${215 - blue * 180},${220 - blue * 150},${240 - blue * 10})`)
          ctx.fillStyle = g
          ctx.fillRect(x - w / 2, y0 - hgt, w, hgt)
          ctx.fillStyle = `rgba(20,30,90,${0.08 + blue * 0.25})`
          ctx.fillRect(x + w / 2 - 1, y0 - hgt, 1, hgt)
        }
      }

      // Soft ground shadow + chrome sphere
      const sx = 150
      const sy = 92 + Math.sin(t * 1.2) * 3
      const R = 26
      ctx.save()
      ctx.filter = 'blur(6px)'
      ctx.fillStyle = 'rgba(20,30,100,.35)'
      ctx.beginPath()
      ctx.ellipse(sx, sy + R + 8, R * 1.1, 7, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      let g = ctx.createRadialGradient(sx - 9, sy - 10, 2, sx, sy, R)
      g.addColorStop(0, '#9fc3ff')
      g.addColorStop(0.25, '#3b6cff')
      g.addColorStop(0.6, '#0d1c7a')
      g.addColorStop(0.85, '#050a2e')
      g.addColorStop(1, '#1b3cc8')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(sx, sy, R, 0, Math.PI * 2)
      ctx.fill()

      g = ctx.createRadialGradient(sx, sy + R * 0.9, 2, sx, sy + R * 0.6, R * 0.8)
      g.addColorStop(0, 'rgba(120,170,255,.95)')
      g.addColorStop(1, 'rgba(120,170,255,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(sx, sy, R, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = 'rgba(255,255,255,.95)'
      ctx.beginPath()
      ctx.ellipse(sx - 10, sy - 12, 6, 3.5, -0.6, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = 'rgba(255,255,255,.35)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(sx, sy, R - 0.5, 0, Math.PI * 2)
      ctx.stroke()
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      draw(0)
      return
    }

    let raf = 0
    let running = false
    const loop = (now: number) => {
      if (!running) return
      draw(now / 1000)
      raf = requestAnimationFrame(loop)
    }

    draw(0)
    const io = new IntersectionObserver(
      ([entry]) => {
        const next = Boolean(entry?.isIntersecting)
        if (next === running) return
        running = next
        if (running) raf = requestAnimationFrame(loop)
        else cancelAnimationFrame(raf)
      },
      { threshold: 0.1 },
    )
    io.observe(cv)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <div aria-hidden className={`relative flex flex-col items-center justify-center ${className}`}>
      {showStem && (
        <span className="h-14 w-px bg-gradient-to-b from-[#3b58ec]/70 via-[#3b58ec]/35 to-transparent" />
      )}
      <canvas ref={canvasRef} className="block h-auto w-[300px] max-w-full sm:w-[340px]" style={{ aspectRatio: '300 / 190' }} />
    </div>
  )
}
