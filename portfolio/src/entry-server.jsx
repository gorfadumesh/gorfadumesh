import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const BUILD_DATE = import.meta.env.VITE_BUILD_DATE

/** Called by scripts/prerender.mjs after `vite build --ssr`. Must stay free of browser-only code paths. */
export function render() {
  return renderToString(<App />)
}
