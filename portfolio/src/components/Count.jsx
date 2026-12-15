/**
 * Number that counts up when scrolled into view (see useSiteEffects). The markup always contains the
 * FINAL value, so crawlers, no-JS and reduced-motion visitors read the real number.
 */
export function Count({ value, prefix = '', suffix = '' }) {
  return (
    <span data-count={value} data-prefix={prefix} data-suffix={suffix}>
      {`${prefix}${value}${suffix}`}
    </span>
  )
}
