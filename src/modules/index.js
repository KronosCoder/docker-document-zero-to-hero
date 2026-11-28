import { parts } from './parts.js'

// โหลดทุก module ในโฟลเดอร์นี้อัตโนมัติ (m01-..., m02-..., ...)
const files = import.meta.glob('./m*.jsx', { eager: true })

export const modules = Object.values(files)
  .map((mod) => ({ ...mod.meta, Content: mod.default, quiz: mod.quiz ?? [] }))
  .sort((a, b) => a.num - b.num)

export const partsWithModules = parts.map((p) => ({
  ...p,
  modules: modules.filter((m) => m.part === p.id),
}))

export const getModule = (slug) => modules.find((m) => m.slug === slug)

export const getNeighbors = (slug) => {
  const i = modules.findIndex((m) => m.slug === slug)
  return { prev: modules[i - 1] ?? null, next: modules[i + 1] ?? null }
}

export const getPart = (id) => parts.find((p) => p.id === id)

export const pad = (n) => String(n).padStart(2, '0')
