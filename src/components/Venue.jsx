import { useEffect, useState } from 'react'
import { wedding } from '../wedding.js'

const { groom, bride, venue } = wedding

export default function Venue() {
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(t)
  }, [toast])

  const share = async () => {
    const title = `${groom.name} & ${bride.name}'s Wedding Invitation`
    const text = `You are cordially invited to celebrate the wedding of ${groom.fullName} & ${bride.fullName}! 🌸\n\nVenue: ${venue.address}\nLocation: https://maps.google.com/?q=${venue.coords}`
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
        return
      } catch (err) {
        if (err.name === 'AbortError') return
      }
    }
    const message = `${title}\n\n${text}\n\nInvitation: ${url}`
    try {
      await navigator.clipboard.writeText(message)
      setToast('Invitation & location copied!')
    } catch {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
    }
  }

  return (
    <section className="venue" id="venue">
      {toast && <div className="toast" role="status">{toast}</div>}
      <div className="reveal">
        <p className="label">Venue</p>
        <h2 className="title">Where We Celebrate</h2>
        <div className="ornament">✿</div>
        <h3 className="venue-name">{venue.name}</h3>
        <p className="venue-address">{venue.address}</p>
      </div>
      <div className="map-frame reveal">
        <span className="map-badge">✦ {venue.badge} ✦</span>
        <iframe
          title={`Map of ${venue.name}`}
          src={`https://maps.google.com/maps?q=${venue.coords}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="venue-actions reveal">
        <button type="button" className="btn solid" onClick={share}>Share invitation and location</button>
        <a className="btn outline" href={venue.mapsUrl} target="_blank" rel="noopener noreferrer">View on Maps</a>
      </div>
    </section>
  )
}
