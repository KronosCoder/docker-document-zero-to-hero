import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CircleCheckBig, Clock, Flag, Undo2 } from 'lucide-react'
import { getModule, getNeighbors, getPart, pad } from '../modules/index.js'
import { useProgress } from '../lib/progress.jsx'
import Quiz from '../components/Quiz.jsx'
import Toc from '../components/Toc.jsx'
import NotFound from './NotFound.jsx'

function CompleteBar({ slug, next }) {
  const { isDone, setDone } = useProgress()
  const done = isDone(slug)
  return (
    <div className="complete" data-done={done || undefined}>
      {done ? (
        <>
          <CircleCheckBig size={22} className="complete-icon" aria-hidden />
          <p>
            <strong>เรียนจบบทนี้แล้ว</strong>
            {next ? ` ต่อไปคือบทที่ ${pad(next.num)}: ${next.title}` : ' นี่คือบทสุดท้ายแล้ว ยินดีด้วย!'}
          </p>
          <button type="button" className="btn btn-ghost" onClick={() => setDone(slug, false)}>
            <Undo2 size={15} aria-hidden /> ยกเลิก
          </button>
        </>
      ) : (
        <>
          <Flag size={20} className="complete-icon" aria-hidden />
          <p>อ่านจบและลองทำตามแล้ว? กดบันทึกไว้ ระบบจะจำไว้ให้บนเส้นทางด้านซ้าย</p>
          <button type="button" className="btn btn-primary" onClick={() => setDone(slug, true)}>
            <CircleCheckBig size={16} aria-hidden /> เรียนจบบทนี้แล้ว
          </button>
        </>
      )}
    </div>
  )
}

function Pager({ prev, next }) {
  return (
    <nav className="pager" aria-label="บทก่อนหน้าและถัดไป">
      {prev ? (
        <Link to={`/m/${prev.slug}`} className="pager-link prev">
          <span className="pager-dir">
            <ArrowLeft size={15} aria-hidden /> บทก่อนหน้า
          </span>
          <span className="pager-title">
            {pad(prev.num)} · {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={`/m/${next.slug}`} className="pager-link next">
          <span className="pager-dir">
            บทถัดไป <ArrowRight size={15} aria-hidden />
          </span>
          <span className="pager-title">
            {pad(next.num)} · {next.title}
          </span>
        </Link>
      ) : (
        <Link to="/cheatsheet" className="pager-link next">
          <span className="pager-dir">
            ภาคผนวก <ArrowRight size={15} aria-hidden />
          </span>
          <span className="pager-title">Cheatsheet & Troubleshooting</span>
        </Link>
      )}
    </nav>
  )
}

export default function ModulePage() {
  const { slug } = useParams()
  const m = getModule(slug)
  if (!m) return <NotFound />

  const { prev, next } = getNeighbors(slug)
  const part = getPart(m.part)
  const { Content } = m

  return (
    <div className="page page-module">
      <article className="article" key={slug}>
        <header className="mod-head">
          <h1>
            <span className="mod-num" aria-label={`บทที่ ${m.num}`}>
              {pad(m.num)}
            </span>
            <span className="mod-title">{m.title}</span>
          </h1>
          <p className="lead">{m.summary}</p>
          <p className="mod-meta">
            <span>
              <Clock size={15} aria-hidden /> อ่านประมาณ {m.minutes} นาที
            </span>
            <span>
              ภาค {part.id} · {part.th}
            </span>
          </p>
        </header>

        <div className="prose">
          <Content />
        </div>

        <Quiz slug={slug} quiz={m.quiz} />
        <CompleteBar slug={slug} next={next} />
        <Pager prev={prev} next={next} />
      </article>

      <aside className="toc-col">
        <Toc deps={slug} />
      </aside>
    </div>
  )
}
