import { projects } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'
import { Tags } from '../components/Tags.jsx'

const COLORS = ['var(--b)', 'var(--g)', 'var(--y)', 'var(--p)']

export function Work() {
  return (
    <section className="sec w" id="work" aria-labelledby="work-h">
      <SectionHead id="work-h" kicker="Selected work" intro="Products across edtech, fintech, healthtech and delivery.">
        Stuff I <em>built</em>
      </SectionHead>
      <div className="pj">
        {projects.map((p, i) => (
          <article className="card pj-card" key={p.id} data-reveal style={{ '--i': i % 2, '--c': COLORS[i % COLORS.length] }}>
            <div className="pj-top">
              <span>{p.figure.caption}</span>
              <b>{p.figure.value}</b>
            </div>
            <div className="pj-bd">
              <p className="pill">{p.type} · {p.role}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <Tags items={p.tech} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
