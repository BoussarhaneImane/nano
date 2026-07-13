import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    // Ajoutez ces options si nécessaire
    hmr: {
      overlay: true
    }
  }
})