import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' sayesinde proje Netlify, Vercel ve GitHub Pages'te sorunsuz açılır.
export default defineConfig({
  base: './',
  plugins: [react()],
})
