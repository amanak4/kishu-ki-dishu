import { wedding } from '../wedding.js'

const formatDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`)
  const day = d.toLocaleDateString('en-US', { weekday: 'short' })
  return `${day} · ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`
}

export default function Events() {
  return (
    <section className="events" id="events">
      <div className="reveal">
        <h2 className="title">Events Schedule</h2>
        <div className="ornament">✿</div>
      </div>
      <div className="events-list">
        {wedding.events.map((event) => (
          <article className="event reveal" key={event.title}>
            <div className="event-art" data-art={event.art}>
              <img src={event.image} alt="" loading="lazy" />
              <span className="sparkles" aria-hidden="true" />
              <h3>{event.title}</h3>
            </div>
            <div className="event-details">
              <p className="event-date">{formatDate(event.date)}</p>
              <p className="event-time">{event.time}</p>
              <p className="event-venue">{event.venue}</p>
              {event.note && <p className="event-note">{event.note}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
