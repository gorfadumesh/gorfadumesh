import { faq } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'

/**
 * Answer-engine section. The visible Q&A text is byte-identical to the FAQPage JSON-LD (built from the
 * same `faq` array); the data-faq-* hooks let scripts/verify-build.mjs prove it.
 */
export function Faq() {
  return (
    <section className="sec w" id="faq" aria-labelledby="faq-h">
      <SectionHead id="faq-h" kicker="FAQ" intro="Short, factual answers about Umesh Gorfad's work, stack and background.">
        Questions, <em>answered</em>
      </SectionHead>
      <div className="faq">
        {faq.map((f, i) => (
          <details className="card faq-item" key={f.q} open={i === 0} data-reveal style={{ '--i': i % 3 }}>
            <summary>
              <h3 data-faq-q>{f.q}</h3>
              <span className="chev" aria-hidden="true" />
            </summary>
            <div className="faq-a" data-faq-a>
              <p>{f.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
