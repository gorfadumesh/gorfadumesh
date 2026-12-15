import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Visible "Last updated" date + JSON-LD dateModified come from the build, not from the visitor's clock.
const BUILD_DATE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10)

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.VITE_BUILD_DATE': JSON.stringify(BUILD_DATE) },
})
