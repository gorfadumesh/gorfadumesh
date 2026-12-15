import { personal } from '../data/content.js'
import { useClock } from '../hooks/useClock.js'

/** Live local time for the owner (IST). Renders "--:--" on the server and first paint, then ticks. */
export function LocalTime() {
  const time = useClock(personal.timeZone)
  return <span className="num">{time ?? '--:--'}</span>
}
