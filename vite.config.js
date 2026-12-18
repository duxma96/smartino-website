import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base './' keeps asset paths relative, so the build works both on a
// GitHub Pages project URL (/smartino-website/) and on a custom domain root.
// Kontakt forma lokalno: cd server && npm ci && FORM_DRY_RUN=1 node kontakt.mjs
const proxy = { '/api': 'http://localhost:4020' }

export default defineConfig({
  base: './',
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
  build: {
    rollupOptions: {
      input: ['index.html', 'pametna-kuca/index.html', 'pametni-biznis/index.html', 'kamere/index.html', 'platforma/index.html'],
    },
  },
})
