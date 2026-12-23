import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/sreerajcv/', // GitHub Pages serves the site under the repository name
  plugins: [react(), tailwindcss()],
})
