/** Drawn arrows (the latin font subsets have no ↗ ↓ glyphs, so don't rely on fallback fonts). */
export function Arrow({ dir = 'ne' }) {
  return (
    <svg className="arr" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d={dir === 'down' ? 'M6 1.5v9M2.2 7 6 10.8 9.8 7' : 'M2.5 9.5l7-7M4 2.5h5.5V8'} />
    </svg>
  )
}
