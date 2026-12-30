import { useEffect, useRef } from 'react'

const COLORS = ['#d4af37', '#7b1024', '#c0603b', '#e8c85a', '#9b2040', '#f4b6c2']
const rand = (a, b) => a + Math.random() * (b - a)

export default function Confetti() {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const w = (el.width = window.innerWidth)
    const h = (el.height = window.innerHeight)
    const spread = Math.min(w, 600) / 400
    const lift = Math.sqrt(h / 800)
    const bits = Array.from({ length: 160 }, (_, i) => {
      const dir = i % 2 ? 1 : -1
      return {
        x: dir > 0 ? 0 : w,
        y: h - 40,
        vx: dir * rand(2, 9) * spread,
        vy: -rand(12, 24) * lift,
        rot: rand(0, 6.3),
        spin: rand(-0.15, 0.15),
        size: rand(6, 12),
        color: COLORS[i % COLORS.length],
        life: 1,
      }
    })
    let frame
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      let alive = false
      for (const b of bits) {
        if (b.life <= 0 || b.y > h + 20) continue
        alive = true
        b.x += b.vx
        b.y += b.vy
        b.vx *= 0.98
        b.vy = Math.min(b.vy + 0.35, 5)
        b.rot += b.spin
        if (b.vy > 0) b.life -= 0.008
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rot)
        ctx.globalAlpha = Math.max(0, b.life)
        ctx.fillStyle = b.color
        ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.66)
        ctx.restore()
      }
      if (alive) frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={canvas} className="confetti" aria-hidden="true" />
}
