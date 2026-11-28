import { Link, NavLink } from 'react-router-dom'
import { Check, Compass, NotebookTabs, RotateCcw } from 'lucide-react'
import Whale from './Whale.jsx'
import { modules, partsWithModules, pad } from '../modules/index.js'
import { useProgress } from '../lib/progress.jsx'

export default function RouteMap() {
  const { isDone, done, resetAll } = useProgress()
  const total = modules.length
  const count = modules.filter((m) => done.includes(m.slug)).length

  function onReset() {
    if (window.confirm('ล้างความคืบหน้าและคำตอบ quiz ทั้งหมด?')) resetAll()
  }

  return (
    <div className="routemap">
      <Link to="/" className="brand">
        <Whale size={44} spout={false} />
        <span className="brand-text">
          <span className="brand-name">Docker Zero to Hero</span>
          <span className="brand-sub">คอร์ส Docker ฉบับลงมือทำ</span>
        </span>
      </Link>

      <div className="voyage" aria-label={`เรียนจบแล้ว ${count} จาก ${total} บท`}>
        <div className="voyage-text">
          <span>เดินทางมาแล้ว</span>
          <strong>
            {count}/{total} บท
          </strong>
        </div>
        <div className="voyage-track">
          <span className="voyage-fill" style={{ width: `${(count / total) * 100}%` }} />
        </div>
      </div>

      <nav className="route">
        <NavLink to="/" end className="route-link">
          <Compass size={17} aria-hidden /> ภาพรวมคอร์ส
        </NavLink>

        {partsWithModules.map((part) => (
          <section key={part.id} className="leg">
            <h2 className="leg-title">
              <span className="leg-no">ภาค {part.id}</span>
              <span className="leg-name">{part.name}</span>
            </h2>
            <ol className="stops">
              {part.modules.map((m) => {
                const finished = isDone(m.slug)
                return (
                  <li key={m.slug} className="stop" data-done={finished || undefined}>
                    <NavLink to={`/m/${m.slug}`} className="stop-link">
                      <span className="stop-dot" aria-hidden>
                        <Check size={10} strokeWidth={3.5} />
                      </span>
                      <span className="stop-num">{pad(m.num)}</span>
                      <span className="stop-title">{m.title}</span>
                      {finished && <span className="sr-only">(เรียนจบแล้ว)</span>}
                    </NavLink>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}

        <NavLink to="/cheatsheet" className="route-link">
          <NotebookTabs size={17} aria-hidden /> Cheatsheet & Troubleshooting
        </NavLink>
      </nav>

      {count > 0 && (
        <button type="button" className="reset" onClick={onReset}>
          <RotateCcw size={14} aria-hidden /> เริ่มนับความคืบหน้าใหม่
        </button>
      )}
    </div>
  )
}
