import { wedding } from '../wedding.js'

export default function Blessings() {
  return (
    <>
      <section className="presence" id="presence">
        <div className="reveal">
          <h2 className="title">{wedding.presenceTitle}</h2>
          <div className="ornament">✿</div>
          <p className="quote">{wedding.presenceQuote}</p>
        </div>
      </section>
      <section className="family" id="family">
        <div className="family-card reveal">
          <p className="label gold">With Love</p>
          <h2 className="title">{wedding.familyTitle}</h2>
          <div className="ornament">✿</div>
          <p className="quote">{wedding.familyQuote}</p>
        </div>
      </section>
    </>
  )
}
