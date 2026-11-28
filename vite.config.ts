import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The three.js chunk (~900 kB) is lazy-loaded only when a 3D section nears the viewport.
  build: { chunkSizeWarningLimit: 1000 },
})
