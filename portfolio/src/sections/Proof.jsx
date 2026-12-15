import { metrics } from '../data/content.js'
import { Count } from '../components/Count.jsx'
import { SectionHead } from '../components/SectionHead.jsx'

export function Proof() {
  return (
    <section className="sec w" id="proof" aria-labelledby="proof-h">
      <SectionHead id="proof-h" kicker="By the numbers">
        Numbers that <em>talk</em>
      </SectionHead>
      <ul className="mets">
        {metrics.map((m, i) => (
          <li className="card met" key={m.label} data-reveal style={{ '--i': i }}>
            <b><Count value={m.value} prefix={m.prefix} suffix={m.suffix} /></b>
            <span className="met-l">{m.label}</span>
            <span className="met-n">{m.note}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
