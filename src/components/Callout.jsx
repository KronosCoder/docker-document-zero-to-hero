import { Info, Lightbulb, TriangleAlert, Sparkles } from 'lucide-react'
import Whale from './Whale.jsx'

const KINDS = {
  tip: { icon: Lightbulb, title: 'น้องวาฬแนะนำ' },
  note: { icon: Info, title: 'รู้ไว้หน่อย' },
  warn: { icon: TriangleAlert, title: 'ระวังตรงนี้' },
  win: { icon: Sparkles, title: 'เก่งมาก!' },
}

/**
 * <Callout kind="tip">...</Callout>
 * kind: tip | note | warn | win
 */
export default function Callout({ kind = 'note', title, children }) {
  const k = KINDS[kind] ?? KINDS.note
  const Icon = k.icon
  return (
    <aside className={`callout callout-${kind}`}>
      <div className="callout-mark" aria-hidden>
        {kind === 'tip' ? <Whale size={40} spout={false} mood="wink" /> : <Icon size={18} />}
      </div>
      <div className="callout-body">
        <p className="callout-title">{title ?? k.title}</p>
        {children}
      </div>
    </aside>
  )
}
