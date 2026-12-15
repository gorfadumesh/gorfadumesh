import { experience } from '../data/content.js'
import { SectionHead } from '../components/SectionHead.jsx'
import { Tags } from '../components/Tags.jsx'

const COLORS = ['var(--y)', 'var(--p)', 'var(--g)', 'var(--b)']

export function Experience() {
  return (
    <section className="sec w" id="experience" aria-labelledby="exp-h">
      <SectionHead id="exp-h" kicker="Experience" intro="Four roles since October 2020, newest first.">
        Where I've <em>shipped</em>
      </SectionHead>
      <div className="stack-cards">
        {experience.map((e, i) => (
          <article className="card job" key={e.id} style={{ '--k': i, '--c': COLORS[i % COLORS.length] }}>
            <div className="job-hd">
              <div>
                <h3>{e.role}</h3>
                <p className="co">
                  <span className="chip">{e.company}</span>
                  {e.subtitle && <span className="sub">{e.subtitle}</span>}
                </p>
              </div>
              <p className="dates">
                <time dateTime={e.start}>{e.dates.split(' — ')[0]}</time> — {e.end ? <time dateTime={e.end}>{e.dates.split(' — ')[1]}</time> : 'Present'}
              </p>
            </div>
            <div className="job-cols">
              <ul className="bul">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div>
                <p className="impact">
                  <b>{e.impact.figure}</b>
                  <span>{e.impact.caption}</span>
                </p>
                <Tags items={e.tech} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
