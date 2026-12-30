
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    proxy: {
      '/auth': 'http://127.0.0.1:5001',
      '/upload': 'http://127.0.0.1:5001',
      '/meetings': 'http://127.0.0.1:5001',
      '/tasks': 'http://127.0.0.1:5001',
      '/stats': 'http://127.0.0.1:5001',
    },
  },
})
