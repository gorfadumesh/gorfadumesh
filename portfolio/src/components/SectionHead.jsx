/** Section heading: "Where I've <em>shipped</em>". `id` is used by aria-labelledby on the section. */
export function SectionHead({ id, kicker, children, intro }) {
  return (
    <header className="sec-head" data-reveal>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{children}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  )
}
