import { useEffect, useState } from 'react'

/** "ในหน้านี้": อ่าน h2[id] จาก article แล้วไฮไลต์หัวข้อที่กำลังอ่าน */
export default function Toc({ deps }) {
  const [items, setItems] = useState([])
  const [active, setActive] = useState(null)

  useEffect(() => {
    const heads = [...document.querySelectorAll('.article h2[id]')]
    setItems(heads.map((h) => ({ id: h.id, text: h.textContent })))

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -65% 0px' },
    )
    heads.forEach((h) => io.observe(h))
    return () => io.disconnect()
  }, [deps])

  if (items.length < 2) return null

  return (
    <nav className="toc" aria-label="หัวข้อในหน้านี้">
      <p className="toc-title">ในบทนี้</p>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className={active === it.id ? 'active' : ''}>
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
