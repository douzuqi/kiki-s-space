import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this repository from /kiki-s-space/. Local development
  // and Vercel continue to use the site root.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/kiki-s-space/' : '/',
})
