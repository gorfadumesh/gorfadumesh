import { useRef } from 'react'

const LINKS = [
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['stack', 'Stack'],
  ['about', 'About'],
  ['faq', 'FAQ'],
]

export function SiteHeader() {
  const menu = useRef(null)
  const close = () => menu.current && (menu.current.open = false)
  return (
    <header className="site-header">
      <div className="card bar">
        <a className="logo" href="#top" onClick={close}>
          <span className="logo-mark" aria-hidden="true">UG</span>
          <span className="logo-text">
            <b>Umesh Gorfad</b>
            <small>Full-stack developer</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>

        <a className="btn btn--white btn--sm cta-top" href="#contact">Say hello</a>

        {/* No-JS-safe mobile menu: a native <details> */}
        <details className="menu" ref={menu}>
          <summary aria-label="Menu"><span aria-hidden="true" /></summary>
          <div className="card sheet">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={close}>{label}</a>
            ))}
            <a href="#contact" className="btn btn--pink" onClick={close}>Say hello</a>
          </div>
        </details>
      </div>
    </header>
  )
}
