import { ticker } from '../data/content.js'

/** Decorative skills tape. The same skills are listed in text in the Stack section, so it is hidden from assistive tech. */
export function Ticker() {
  const items = [...ticker, ...ticker]
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track">
        {items.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  )
}
