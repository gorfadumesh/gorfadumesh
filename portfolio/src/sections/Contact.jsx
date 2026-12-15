import { personal } from '../data/content.js'
import { Button } from '../components/Button.jsx'
import { LocalTime } from '../components/LocalTime.jsx'

export function Contact() {
  return (
    <section className="sec w" id="contact" aria-labelledby="contact-h">
      <div className="card end" data-reveal>
        <h2 id="contact-h">
          Let's build something <em>extraordinary</em>
        </h2>
        <div className="cta">
          <Button href={`mailto:${personal.email}`}>Email me</Button>
          <Button href={personal.linkedin} tone="blue" external>LinkedIn</Button>
          <Button href={personal.github} tone="white" external>GitHub</Button>
          <Button href={personal.resumeUrl} tone="white" arrow="down" download="Umesh_Gorfad_Resume.pdf">Résumé</Button>
        </div>
        <dl className="contact-list">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${personal.email}`}>{personal.email}</a></dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a></dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{personal.location}</dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd><LocalTime /> IST</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
