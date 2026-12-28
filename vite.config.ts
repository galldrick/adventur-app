import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub repository name, or the published site can't find its files
export default defineConfig({
  base: '/adventur-app/',
  plugins: [react()],
})
