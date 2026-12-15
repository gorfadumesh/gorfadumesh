import { about, education, interests, languages, strengths } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'

export function About() {
  return (
    <section className="sec w" id="about" aria-labelledby="about-h">
      <SectionHead id="about-h" kicker="About">
        From Commerce to <em>code</em>
      </SectionHead>
      <div className="ab">
        <div className="card ab-story" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="strengths">
            {strengths.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b> — {s.body}
              </li>
            ))}
          </ul>
        </div>
        <div className="card ab-facts" data-reveal style={{ '--i': 1 }}>
          <dl>
            {about.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Education</dt>
              <dd>{education.degree}, {education.school} ({education.years})</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{languages.map((l) => l.name).join(', ')}</dd>
            </div>
            <div>
              <dt>Off the clock</dt>
              <dd>{interests.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
