import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub Pages repo name so assets resolve correctly.
export default defineConfig({
  plugins: [react()],
  base: '/CambridgeExam/',
})
