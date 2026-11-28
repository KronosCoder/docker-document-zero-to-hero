import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import RouteMap from './RouteMap.jsx'
import TopBar from './TopBar.jsx'

export default function Layout() {
  const [navOpen, setNavOpen] = useState(false)
  const { pathname } = useLocation()

  // เปลี่ยนหน้าแล้วปิดเมนูมือถือ + เลื่อนขึ้นบนสุด
  useEffect(() => {
    setNavOpen(false)
    window.scrollTo({ top: 0 })
  }, [pathname])

  useEffect(() => {
    if (!navOpen) return
    const onKey = (e) => e.key === 'Escape' && setNavOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navOpen])

  return (
    <div className="shell" data-nav-open={navOpen || undefined}>
      <a className="skip-link" href="#content">
        ข้ามไปที่เนื้อหา
      </a>
      <aside className="rail" id="course-nav" aria-label="สารบัญคอร์ส">
        <RouteMap />
      </aside>
      <button
        className="scrim"
        aria-hidden={!navOpen}
        tabIndex={-1}
        onClick={() => setNavOpen(false)}
      />
      <div className="main-col">
        <TopBar navOpen={navOpen} onMenu={() => setNavOpen((o) => !o)} />
        <main id="content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
