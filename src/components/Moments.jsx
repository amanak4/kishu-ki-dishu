import { useEffect, useRef, useState } from 'react'
import { wedding } from '../wedding.js'

const photos = wedding.moments || []
// Repeat short galleries so one loop is always wider than the screen.
const loop = photos.length ? Array.from({ length: Math.ceil(4 / photos.length) }, () => photos).flat() : []

export default function Moments() {
  const [open, setOpen] = useState(null)
  const track = useRef(null)
  const state = useRef({ x: 0, drag: null, moved: 0, hover: false })
  const swipe = useRef(null)

  const step = (d) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length))

  useEffect(() => {
    const el = track.current
    if (!el) return
    let frame
    const tick = () => {
      const s = state.current
      const width = el.children[loop.length].offsetLeft - el.children[0].offsetLeft
      if (!s.drag && !s.hover) s.x -= 0.7
      if (width > 0) s.x = -((((-s.x % width) + width) % width))
      el.style.transform = `translate3d(${s.x}px,0,0)`
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!photos.length) return null

  const endDrag = () => (state.current.drag = null)

  return (
    <section className="moments" id="moments">
      <div className="reveal">
        <p className="label">A Glimpse of Us</p>
        <h2 className="title">Our Beautiful Moments</h2>
        <div className="ornament">✿</div>
      </div>
      <div
        className="marquee reveal"
        onPointerDown={(e) => Object.assign(state.current, { drag: e.clientX, moved: 0 })}
        onPointerMove={(e) => {
          const s = state.current
          if (s.drag === null) return
          s.x += e.clientX - s.drag
          s.moved += Math.abs(e.clientX - s.drag)
          s.drag = e.clientX
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => (state.current.hover = e.pointerType === 'mouse')}
        onPointerLeave={() => {
          endDrag()
          state.current.hover = false
        }}
      >
        <div className="marquee-track" ref={track}>
          {[...loop, ...loop].map((src, i) => (
            <button
              type="button"
              key={i}
              className="moment"
              tabIndex={i < photos.length ? 0 : -1}
              aria-hidden={i >= photos.length}
              aria-label={`Open photo ${(i % photos.length) + 1}`}
              onClick={(e) => (e.detail === 0 || state.current.moved < 8) && setOpen(i % photos.length)}
            >
              <img src={src} alt={`Couple moment ${(i % photos.length) + 1}`} draggable="false" />
            </button>
          ))}
        </div>
      </div>
      {wedding.hashtag && <p className="hashtag reveal">{wedding.hashtag}</p>}

      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - swipe.current
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
          }}
        >
          <button type="button" className="lb-close" aria-label="Close" autoFocus>✕</button>
          <button type="button" className="lb-arrow prev" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), step(-1))}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[open]} alt={`Couple moment ${open + 1}`} />
            <figcaption>Moment {open + 1} of {photos.length}</figcaption>
          </figure>
          <button type="button" className="lb-arrow next" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), step(1))}>›</button>
        </div>
      )}
    </section>
  )
}
