import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages ไม่รู้จัก route ของ React Router (เช่น /m/compose)
// ถ้า refresh จะได้ 404.html ของ Pages: เลยใช้ index.html เป็น 404.html ด้วย ให้ React โหลดแล้วจัดการ route เอง
const spaFallback = () => ({
  name: 'spa-404-fallback',
  apply: 'build',
  closeBundle() {
    const out = resolve('dist')
    copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
  },
})

export default defineConfig(({ command }) => ({
  // ตอน build ใช้ path ของ repo บน GitHub Pages, ตอน dev ใช้ / เหมือนเดิม
  base: command === 'build' ? '/docker-document-zero-to-hero/' : '/',
  plugins: [react(), spaFallback()],
  server: { port: 5180 },
  build: { chunkSizeWarningLimit: 800 },
}))
