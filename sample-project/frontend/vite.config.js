import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ตอน dev: ส่ง request /api ต่อไปให้ service "api" ใน Docker network
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    watch: { usePolling: true }, // ให้ hot reload ทำงานบน Windows + bind mount
    proxy: {
      '/api': process.env.API_URL || 'http://localhost:3000',
    },
  },
})
