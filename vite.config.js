import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/react-job-listing-ui/',
  plugins: [
    tailwindcss(),
  ],
})
