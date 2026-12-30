import { useEffect, useRef, useState } from 'react'
import { wedding } from './wedding.js'
import Curtain from './components/Curtain.jsx'
import Petals from './components/Petals.jsx'
import Music from './components/Music.jsx'
import Hero from './components/Hero.jsx'
import SaveTheDate from './components/SaveTheDate.jsx'
import Moments from './components/Moments.jsx'
import Events from './components/Events.jsx'
import Blessings from './components/Blessings.jsx'
import Venue from './components/Venue.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [locked, setLocked] = useState(false)
  const musicRef = useRef(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', !opened || locked)
  }, [opened, locked])

  useEffect(() => {
    if (!opened) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }),
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [opened])

  const open = () => {
    musicRef.current?.play()
    setOpened(true)
  }

  return (
    <div className="invite">
      {wedding.music && <Music ref={musicRef} src={wedding.music} />}
      <Curtain opened={opened} onOpen={open} />
      <Petals burst={opened} />
      <main inert={!opened}>
        <Hero />
        <SaveTheDate active={opened} onLock={setLocked} />
        <Moments />
        <Events />
        <Blessings />
        <Venue />
        <footer className="footer">
          <p className="footer-names">
            {wedding.groom.name} <span>&amp;</span> {wedding.bride.name}
          </p>
          <p className="footer-date">{wedding.footer}</p>
        </footer>
      </main>
    </div>
  )
}
