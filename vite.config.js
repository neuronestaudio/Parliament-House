import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Parliament House runs on its own fixed port so it never collides with the
  // other cinematic-landing sites (Seed of Life 5177 … La Villa 5180).
  server: { port: 5181, strictPort: true },
  preview: { port: 5181, strictPort: true },
})
