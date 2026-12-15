import { useEffect, useState } from 'react'

/** "HH:MM" in the given IANA time zone. `null` until mounted so server and first client render match. */
export function useClock(timeZone) {
  const [time, setTime] = useState(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}
