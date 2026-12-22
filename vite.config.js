import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GITHUB_PAGES=1 builds the preview served at /ethereal-site/.
  // Without it the site is built for its own domain.
  base: process.env.GITHUB_PAGES ? '/ethereal-site/' : '/',
  plugins: [react(), tailwindcss()],
})
