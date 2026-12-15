import { Arrow } from './Arrow.jsx'

/** Neo-brutalist button. `tone`: ink-on-pink (default) | white | blue | green. Renders an <a> (all CTAs are links). */
export function Button({ href, tone = 'pink', arrow = 'ne', external, download, children }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a className={`btn btn--${tone}`} href={href} download={download} {...ext}>
      {children}
      {arrow && <Arrow dir={arrow} />}
    </a>
  )
}
