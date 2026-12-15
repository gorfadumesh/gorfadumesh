import { Fragment } from 'react'
import { personal } from '../data/content.js'
import { SITE } from '../seo/site.js'
import { Button } from '../components/Button.jsx'
import { LocalTime } from '../components/LocalTime.jsx'
import { Ticker } from '../components/Ticker.jsx'

const HEADLINE = ['I', 'build', 'products', 'that']

export function Hero() {
  const { portrait } = SITE
  const { availability } = personal
  return (
    <div id="top">
      <section className="hero w" aria-labelledby="h1">
        <div className="hero-copy">
          {availability && (
            <p className="hi">
              <i className="live" aria-hidden="true" />
              {availability.label}
            </p>
          )}

          {/* real spaces between words so the text reads "I build products that matter." */}
          <h1 id="h1">
            {HEADLINE.map((w, i) => (
              <Fragment key={w}>
                <span className="pop" style={{ '--i': i }}>{w}</span>{' '}
              </Fragment>
            ))}
            <span className="hl pop" style={{ '--i': 4 }}>matter</span>
            <span className="dot pop" style={{ '--i': 5 }}>.</span>
          </h1>

          <p className="lede">
            <strong>{personal.title}.</strong> {personal.tagline}
          </p>

          <div className="cta">
            <Button href="#work" arrow="down">View selected work</Button>
            <Button href={personal.resumeUrl} tone="white" arrow="down" download="Umesh_Gorfad_Resume.pdf">Résumé</Button>
            <Button href={personal.github} tone="blue" external>GitHub</Button>
          </div>

          <p className="status">
            {personal.city}, IN · <LocalTime /> IST · 5+ yrs shipping
          </p>
        </div>

        <figure className="pic">
          <div className="card frame">
            <picture>
              <source type="image/avif" srcSet="/umesh-gorfad-agentic-full-stack-developer-surat-480.avif 480w, /umesh-gorfad-agentic-full-stack-developer-surat-800.avif 800w, /umesh-gorfad-agentic-full-stack-developer-surat-1122.avif 1122w" sizes="(max-width: 1000px) 340px, 420px" />
              <source type="image/webp" srcSet="/umesh-gorfad-agentic-full-stack-developer-surat-480.webp 480w, /umesh-gorfad-agentic-full-stack-developer-surat-800.webp 800w, /umesh-gorfad-agentic-full-stack-developer-surat-1122.webp 1122w" sizes="(max-width: 1000px) 340px, 420px" />
              <img
                src="/umesh-gorfad-agentic-full-stack-developer-surat-800.jpg"
                srcSet="/umesh-gorfad-agentic-full-stack-developer-surat-480.jpg 480w, /umesh-gorfad-agentic-full-stack-developer-surat-800.jpg 800w, /umesh-gorfad-agentic-full-stack-developer-surat-1122.jpg 1122w"
                sizes="(max-width: 1000px) 340px, 420px"
                width={portrait.width}
                height={portrait.height}
                alt={portrait.alt}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <div className="burst" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <polygon points="60,4 71,23 92,12 94,35 117,38 106,58 120,76 98,84 98,107 75,104 64,120 53,104 30,107 28,84 6,76 20,58 9,38 32,35 35,12 52,23" />
            </svg>
            <span><b>80K+</b>users</span>
          </div>
          <div className="badge" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs><path id="badge-ring" d="M50 50m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" /></defs>
              <text><textPath href="#badge-ring" textLength="266" lengthAdjust="spacing">AGENTIC FULL-STACK DEVELOPER · SURAT, INDIA ·</textPath></text>
            </svg>
            <span><b>5+</b>yrs</span>
          </div>
        </figure>
      </section>
      <Ticker />
    </div>
  )
}
