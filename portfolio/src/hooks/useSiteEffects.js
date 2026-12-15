import { useEffect } from 'react'

const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4)

function countUp(el) {
  const to = Number(el.dataset.count)
  const pre = el.dataset.prefix || ''
  const suf = el.dataset.suffix || ''
  const start = performance.now()
  const duration = 1400
  el.textContent = `${pre}0${suf}`
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration)
    el.textContent = `${pre}${Math.round(to * easeOutQuart(p))}${suf}`
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

/**
 * Page-level, client-only behaviour. All of it is progressive enhancement over the prerendered HTML:
 *  1. marks <html class="ready"> (cancels the no-anim fail-safe)
 *  2. scroll reveals: sets [data-in] on [data-reveal] elements via IntersectionObserver, and counts
 *     up [data-count] numbers inside them (text starts as the final value, so crawlers/no-JS see it)
 *  3. scrollspy: marks the nav link of the section in view with aria-current
 *  4. print: opens every <details> before printing and restores afterwards
 */
export function useSiteEffects() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('ready')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // 2. reveals
    const targets = [...document.querySelectorAll('[data-reveal]')]
    let io
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-in', ''))
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.setAttribute('data-in', '')
            entry.target.querySelectorAll('[data-count]').forEach(countUp)
            io.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      )
      targets.forEach((el) => io.observe(el))
    }

    // 3. scrollspy
    const links = [...document.querySelectorAll('.nav a[href^="#"]')]
    let spy
    if ('IntersectionObserver' in window) {
      spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            links.forEach((a) => {
              if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true')
              else a.removeAttribute('aria-current')
            })
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      )
      links.forEach((a) => {
        const sec = document.getElementById(a.getAttribute('href').slice(1))
        if (sec) spy.observe(sec)
      })
    }

    // 4. print
    const opened = []
    const beforePrint = () =>
      document.querySelectorAll('details:not([open])').forEach((d) => {
        d.setAttribute('open', '')
        opened.push(d)
      })
    const afterPrint = () => opened.splice(0).forEach((d) => d.removeAttribute('open'))
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)

    return () => {
      io?.disconnect()
      spy?.disconnect()
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [])
}
