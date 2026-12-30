import { wedding } from '../wedding.js'

export default function Curtain({ opened, onOpen }) {
  return (
    <div className={`curtain ${opened ? 'opened' : ''}`} inert={opened}>
      <div className="curtain-door left" />
      <div className="curtain-door right" />
      <div className="seal-wrap">
        <div className="seal-glow" />
        <button type="button" className="seal" onClick={onOpen} aria-label="Open wedding invitation">
          <svg className="seal-rings" viewBox="0 0 200 200" aria-hidden="true">
            <circle className="ring-outer" cx="100" cy="100" r="92" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle className="ring-inner" cx="100" cy="100" r="81" stroke="#e8c85a" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
          <span className="seal-monogram">{wedding.monogram}</span>
          <span className="seal-names">
            {wedding.groom.name} &amp; {wedding.bride.name}
          </span>
        </button>
        <button type="button" className="seal-prompt" onClick={onOpen} tabIndex={-1}>
          <span>✦</span> Tap the seal to open <span>✦</span>
        </button>
      </div>
    </div>
  )
}
