export function Tags({ items, className = '' }) {
  return (
    <ul className={`tags ${className}`} aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}
