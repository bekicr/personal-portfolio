import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      // Forward API calls to XAMPP's Apache (PHP + MySQL) during development.
      // The project lives in htdocs/portfolio-hero, so prefix the path.
      '/api': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => `/portfolio-hero${path}`,
      },
    },
  },
  build: {
    target: 'es2019',
    cssCodeSplit: false,
  },
})
