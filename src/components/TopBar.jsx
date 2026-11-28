import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../lib/theme.jsx'
import { getModule, getPart, pad } from '../modules/index.js'

function Crumbs() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/m/')) {
    const m = getModule(pathname.slice(3))
    if (!m) return null
    const part = getPart(m.part)
    return (
      <>
        <span className="crumb-muted">
          ภาค {part.id} · {part.name}
        </span>
        <ChevronRight size={14} aria-hidden className="crumb-sep" />
        <span>บทที่ {pad(m.num)}</span>
      </>
    )
  }
  if (pathname === '/cheatsheet') return <span>Cheatsheet & Troubleshooting</span>
  return <span>ภาพรวมคอร์ส</span>
}

export default function TopBar({ navOpen, onMenu }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn menu-btn"
        onClick={onMenu}
        aria-expanded={navOpen}
        aria-controls="course-nav"
        aria-label={navOpen ? 'ปิดสารบัญ' : 'เปิดสารบัญ'}
      >
        {navOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <Link to="/" className="topbar-brand">
        Docker Zero to Hero
      </Link>

      <div className="crumbs">
        <Crumbs />
      </div>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggle}
        aria-label={dark ? 'เปลี่ยนเป็นธีมสว่าง' : 'เปลี่ยนเป็นธีมมืด'}
        title={dark ? 'ธีมสว่าง' : 'ธีมมืด'}
      >
        <span className="theme-knob" data-dark={dark || undefined}>
          {dark ? <Moon size={15} /> : <Sun size={15} />}
        </span>
      </button>
    </header>
  )
}
