import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { credits } from '../data/credits.js'

/** รูปถ่ายพร้อมเครดิต: <Photo id="cargo-ship-aerial" caption="..." /> */
export function Photo({ id, caption, alt }) {
  const c = credits[id]
  return (
    <figure className="figure figure-photo">
      <img src={`${import.meta.env.BASE_URL}images/${id}.webp`} alt={alt ?? caption} loading="lazy" width="1280" height="860" />
      <figcaption>
        <span>{caption}</span>
        {c && (
          <span className="credit">
            ภาพ:{' '}
            <a href={c.source} target="_blank" rel="noreferrer">
              {c.author}
            </a>{' '}
            ·{' '}
            <a href={c.licenseUrl} target="_blank" rel="noreferrer">
              {c.license}
            </a>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

/** กรอบสำหรับ diagram SVG: <Diagram caption="..."><ContainerVsVM /></Diagram> */
export function Diagram({ caption, children, wide = false }) {
  const [atEnd, setAtEnd] = useState(false)
  const onScroll = (e) => {
    const el = e.currentTarget
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
  }
  return (
    <figure className={`figure figure-diagram${wide ? ' figure-wide' : ''}`}>
      <div className={`diagram-scroll${atEnd ? ' at-end' : ''}`} onScroll={onScroll}>
        {children}
      </div>
      {!atEnd && (
        <p className="diagram-hint" aria-hidden>
          <MoveHorizontal size={15} /> เลื่อนซ้าย-ขวาเพื่อดูภาพทั้งหมด
        </p>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
