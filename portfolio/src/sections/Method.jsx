import { method } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'

export function Method() {
  return (
    <section className="sec w" id="method" aria-labelledby="method-h">
      <SectionHead id="method-h" kicker="How I work with AI agents" intro="Four steps, from spec to shipped.">
        Spec. Delegate. Review. <em>Ship.</em>
      </SectionHead>
      <ol className="steps">
        {method.map((m, i) => (
          <li className="card step" key={m.n} data-reveal style={{ '--i': i }}>
            <span className="step-n" aria-hidden="true">{m.n}</span>
            <h3>{m.title}</h3>
            <p>{m.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
