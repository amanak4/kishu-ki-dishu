import { useEffect, useImperativeHandle, useRef, useState } from 'react'

export default function Music({ ref, src }) {
  const audio = useRef(null)
  const resume = useRef(false)
  const [playing, setPlaying] = useState(false)

  const play = () => audio.current?.play().catch(() => setPlaying(false))
  useImperativeHandle(ref, () => ({ play }))

  useEffect(() => {
    const onVisibility = () => {
      const el = audio.current
      if (!el) return
      if (document.hidden) {
        resume.current = !el.paused
        el.pause()
      } else if (resume.current) {
        el.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <>
      <audio ref={audio} src={src} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        type="button"
        className={`music ${playing ? '' : 'paused'}`}
        aria-label={playing ? 'Pause music' : 'Play music'}
        onClick={() => (playing ? audio.current.pause() : play())}
      >
        <i /><i /><i /><i />
      </button>
    </>
  )
}
