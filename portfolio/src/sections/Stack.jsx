import { skills } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'

const COLORS = ['var(--y)', '#fff', 'var(--p)', '#fff', 'var(--g)', '#fff', 'var(--b)']

export function Stack() {
  return (
    <section className="sec w" id="stack" aria-labelledby="stack-h">
      <SectionHead id="stack-h" kicker="Stack" intro="Grouped by layer.">
        My <em>toolbox</em>
      </SectionHead>
      <div className="sk">
        {Object.entries(skills).map(([group, items], i) => (
          <div className="card sk-card" key={group} data-reveal style={{ '--i': i % 3, '--c': COLORS[i % COLORS.length] }}>
            <h3>{group}</h3>
            <ul>
              {items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
