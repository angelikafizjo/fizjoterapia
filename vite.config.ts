import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/fizjoterapia/' : '/',
  plugins: [react()],
  build: {
    manifest: true,
  },
})
