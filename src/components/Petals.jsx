import { useEffect, useRef } from 'react'

const COLORS = ['#7b1024', '#9b2040', '#d4af37', '#e8c85a', '#f4b6c2', '#4a0e2a']
const rand = (a, b) => a + Math.random() * (b - a)

const makePetal = (w, h) => ({
  x: rand(0, w),
  y: rand(-h, h),
  vx: rand(-0.4, 0.4),
  vy: rand(0.7, 1.8),
  size: rand(4, 8),
  rot: rand(0, 6.3),
  spin: rand(-0.03, 0.03),
  color: COLORS[Math.floor(rand(0, COLORS.length))],
  life: Infinity,
})

export default function Petals({ burst }) {
  const canvas = useRef(null)
  const petals = useRef([])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w, h, frame
    const resize = () => {
      w = el.width = el.clientWidth
      h = el.height = el.clientHeight
    }
    resize()
    petals.current = Array.from({ length: 26 }, () => makePetal(w, h))

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      petals.current = petals.current.filter((p) => p.life > 0)
      for (const p of petals.current) {
        p.x += p.vx
        p.y += p.vy
        p.rot += p.spin
        let alpha = 0.7
        if (p.life !== Infinity) {
          p.vy += 0.12
          alpha = --p.life / p.max
        } else if (p.y > h + 20) {
          Object.assign(p, makePetal(w, h), { y: -20 })
        }
        const s = p.size
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.moveTo(0, -s)
        ctx.bezierCurveTo(s, -s * 0.4, s * 0.7, s * 0.6, 0, s)
        ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s, -s * 0.4, 0, -s)
        ctx.fill()
        ctx.restore()
      }
      frame = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const el = canvas.current
    if (!burst || !el || !petals.current.length) return
    for (let i = 0; i < 80; i++) {
      const angle = rand(0, Math.PI * 2)
      const speed = rand(3, 12)
      const life = rand(50, 100)
      petals.current.push({
        ...makePetal(el.width, el.height),
        x: el.width / 2,
        y: el.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        max: life,
      })
    }
  }, [burst])

  return <canvas ref={canvas} className="petals" aria-hidden="true" />
}
