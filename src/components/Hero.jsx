import { wedding } from '../wedding.js'

function Person({ person, relation }) {
  return (
    <div className="reveal">
      <h1 className="hero-name">{person.fullName}</h1>
      {person.parents && (
        <p className="parents">
          <span>{relation}</span> {person.parents}
        </p>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="hero" style={{ '--hero-bg': `url(${wedding.heroBackground})` }}>
      <div className="hero-content">
        <img className="ganesh reveal" src={wedding.ganeshImage} alt="Lord Ganesh" />
        <p className="shloka reveal" lang="hi">{wedding.shloka}</p>
        <p className="invite-text reveal">{wedding.inviteText}</p>
        <Person person={wedding.groom} relation="S/O" />
        <p className="with reveal">with</p>
        <Person person={wedding.bride} relation="D/O" />
      </div>
    </section>
  )
}
