import { personal } from '../data/content.js'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const iso = import.meta.env.VITE_BUILD_DATE
const updated = iso ? `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}` : ''

export function SiteFooter() {
  return (
    <footer className="site-footer w">
      <p>
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {personal.name} · {personal.location}
      </p>
      <p suppressHydrationWarning>Last updated {updated}</p>
      <p>
        <a href="/llms-full.txt">Plain-text version</a> · Set in Unbounded &amp; Outfit
      </p>
    </footer>
  )
}
