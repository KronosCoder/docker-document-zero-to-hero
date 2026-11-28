import { createContext, useContext, useId } from 'react'

/* ชุดเครื่องมือวาด diagram: ทุกสีมาจาก CSS variables จึงสลับ light/dark ได้เอง */

const IdCtx = createContext('dg')

export function Svg({ w, h, label, children }) {
  const id = useId().replace(/:/g, '')
  return (
    <IdCtx.Provider value={id}>
      <svg className="dg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
        <defs>
          {['ink', 'accent', 'teal', 'coral'].map((t) => (
            <marker
              key={t}
              id={`${id}-${t}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className={`mk mk-${t}`} />
            </marker>
          ))}
        </defs>
        {children}
      </svg>
    </IdCtx.Provider>
  )
}

/** กล่อง: tone = plain | accent | solid | teal | coral | sun | ghost */
export function Box({ x, y, w, h, title, sub, tone = 'plain', mono = false, r = 10, size = 15, align = 'middle' }) {
  const cx = align === 'start' ? x + 14 : x + w / 2
  const hasSub = Boolean(sub)
  const ty = y + h / 2 + (hasSub ? -4 : 5)
  return (
    <g className={`box box-${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={r} />
      {title && (
        <text x={cx} y={ty} textAnchor={align} className={mono ? 't-mono' : 't-title'} fontSize={size}>
          {title}
        </text>
      )}
      {hasSub && (
        <text x={cx} y={ty + 19} textAnchor={align} className="t-sub" fontSize={12.5}>
          {sub}
        </text>
      )}
    </g>
  )
}

/** ลูกศร: ใส่ points [[x,y],[x,y],...] หรือ d */
export function Arrow({ points, d, tone = 'ink', dashed = false, both = false, label, lx, ly, lanchor = 'middle' }) {
  const id = useContext(IdCtx)
  const path = d ?? `M${points.map((p) => p.join(' ')).join(' L')}`
  return (
    <g className={`arrow arrow-${tone}`}>
      <path
        d={path}
        fill="none"
        strokeDasharray={dashed ? '5 5' : undefined}
        markerEnd={`url(#${id}-${tone})`}
        markerStart={both ? `url(#${id}-${tone})` : undefined}
      />
      {label && (
        <text x={lx} y={ly} textAnchor={lanchor} className="t-label" fontSize={12.5}>
          {label}
        </text>
      )}
    </g>
  )
}

export function T({ x, y, children, size = 13, anchor = 'start', kind = 'sub', weight }) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} className={`t-${kind}`} fontWeight={weight}>
      {children}
    </text>
  )
}

/** กรอบใหญ่ (เช่น Docker Host, VPS) */
export function Frame({ x, y, w, h, label, tone = 'accent' }) {
  return (
    <g className={`frame frame-${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={16} />
      {label && (
        <text x={x + 16} y={y + 24} className="t-frame" fontSize={13.5}>
          {label}
        </text>
      )}
    </g>
  )
}
