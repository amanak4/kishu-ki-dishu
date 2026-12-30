import { useEffect, useRef, useState } from 'react'
import { wedding } from '../wedding.js'
import Confetti from './Confetti.jsx'

const SIZE = 220
const HEARTS = [
  { label: 'Day', value: wedding.date.day },
  { label: 'Month', value: wedding.date.month },
  { label: 'Year', value: wedding.date.year },
]

function paint(canvas) {
  const ctx = canvas?.getContext('2d', { willReadFrequently: true })
  if (!ctx) return
  const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE)
  grad.addColorStop(0, '#c0603b')
  grad.addColorStop(0.5, '#d4754e')
  grad.addColorStop(1, '#a04526')
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, SIZE, SIZE)
  ctx.fillStyle = 'rgba(255,255,255,.6)'
  ctx.font = '600 22px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('SCRATCH', SIZE / 2, SIZE * 0.45)
}

export default function SaveTheDate({ active, onLock }) {
  const [revealed, setRevealed] = useState([false, false, false])
  const [locked, setLocked] = useState(false)
  const section = useRef(null)
  const canvases = useRef([])
  const done = useRef([false, false, false])
  const last = useRef(null)

  const count = revealed.filter(Boolean).length
  const unlocked = count === HEARTS.length

  useEffect(() => {
    canvases.current.forEach(paint)
  }, [])

  useEffect(() => {
    const el = section.current
    if (!active || !el) return
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25 || done.current.every(Boolean)) return
        observer.disconnect()
        const top = el.getBoundingClientRect().top + window.scrollY - Math.max(0, (window.innerHeight - el.offsetHeight) / 2)
        window.scrollTo({ top, behavior: 'smooth' })
        timer = setTimeout(() => {
          if (done.current.every(Boolean)) return
          window.scrollTo({ top, behavior: 'instant' })
          setLocked(true)
          onLock(true)
        }, 800)
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [active, onLock])

  const reveal = (i) => {
    if (done.current[i]) return
    done.current[i] = true
    setRevealed([...done.current])
    if (done.current.every(Boolean)) {
      last.current = null
      setLocked(false)
      onLock(false)
    }
  }

  const scratch = (from, to) => {
    canvases.current.forEach((canvas, i) => {
      if (!canvas || done.current[i]) return
      const r = canvas.getBoundingClientRect()
      const k = SIZE / r.width
      const ctx = canvas.getContext('2d')
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = 76
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo((from.x - r.left) * k, (from.y - r.top) * k)
      ctx.lineTo((to.x - r.left) * k + 0.1, (to.y - r.top) * k)
      ctx.stroke()

      const { data } = ctx.getImageData(0, 0, SIZE, SIZE)
      let cleared = 0
      for (let p = 3; p < data.length; p += 64) if (data[p] === 0) cleared++
      if (cleared / (data.length / 64) > 0.33) reveal(i)
    })
  }

  const onDown = (e) => {
    if (unlocked) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Capture is optional; scratching still works without it.
    }
    last.current = { x: e.clientX, y: e.clientY }
    scratch(last.current, last.current)
  }
  const onMove = (e) => {
    if (!last.current) return
    const next = { x: e.clientX, y: e.clientY }
    scratch(last.current, next)
    if (last.current) last.current = next
  }
  const onUp = () => (last.current = null)

  return (
    <section className="scratch" id="save-the-date" ref={section}>
      {unlocked && <Confetti />}
      <svg width="0" height="0" className="defs" aria-hidden="true">
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d="M.5 .92C.3 .72 0 .56 0 .33 0 .15.15 0 .3 0c.1 0 .17.07.2.13C.53.07.6 0 .7 0c.15 0 .3.15.3.33 0 .23-.3.39-.5.59Z" />
        </clipPath>
      </svg>
      <div className="reveal">
        <p className="label gold">Save the Date</p>
        <h2 className="scratch-title">Reveal Our Big Day</h2>
        <div
          className={`hearts ${unlocked ? 'done' : ''}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {HEARTS.map((heart, i) => (
            <div
              key={heart.label}
              className={`heart ${revealed[i] ? 'revealed' : ''}`}
              role="button"
              tabIndex={revealed[i] ? -1 : 0}
              aria-label={revealed[i] ? `${heart.label}: ${heart.value}` : `Reveal ${heart.label}`}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), reveal(i))}
            >
              <span className="heart-label">{heart.label}</span>
              <span className="heart-value">{heart.value}</span>
              {!revealed[i] && <canvas ref={(el) => (canvases.current[i] = el)} width={SIZE} height={SIZE} />}
            </div>
          ))}
        </div>
        <p className="scratch-hint">Scratch the hearts to reveal</p>
        <div className={`scratch-status ${unlocked ? 'unlocked' : ''}`} aria-live="polite">
          {unlocked ? (
            <>Unlocked! Scroll down to explore <span className="bounce">↓</span></>
          ) : (
            `Scratch all 3 hearts to ${locked ? 'unlock' : 'reveal'} (${count}/3)`
          )}
        </div>
      </div>
    </section>
  )
}
