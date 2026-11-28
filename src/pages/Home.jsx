import { Link } from 'react-router-dom'
import {
  Anchor,
  ArrowRight,
  Check,
  CircleCheck,
  Code2,
  FolderGit2,
  GitBranch,
  Globe,
  MonitorCog,
  NotebookTabs,
  SquareTerminal,
} from 'lucide-react'
import Whale from '../components/Whale.jsx'
import { FileTree } from '../components/Bits.jsx'
import { Diagram } from '../components/Figure.jsx'
import { ComposeArch } from '../diagrams/index.jsx'
import { modules, partsWithModules, pad } from '../modules/index.js'
import { useProgress } from '../lib/progress.jsx'

const projectTree = [
  { name: 'sample-project/', dir: true, depth: 0 },
  { name: 'frontend/', dir: true, depth: 1, note: 'React (Vite)' },
  { name: 'Dockerfile', depth: 2, note: 'multi-stage + Nginx', hl: true },
  { name: 'Dockerfile.dev', depth: 2, note: 'hot reload' },
  { name: 'nginx.conf', depth: 2 },
  { name: 'api/', dir: true, depth: 1, note: 'Express' },
  { name: 'Dockerfile', depth: 2, hl: true },
  { name: 'db/init.sql', depth: 1, note: 'สร้างตาราง' },
  { name: 'docker-compose.yml', depth: 1, note: 'dev', hl: true },
  { name: 'docker-compose.prod.yml', depth: 1, note: 'production', hl: true },
  { name: '.github/workflows/deploy.yml', depth: 1, note: 'CI/CD' },
]

const prereqs = [
  { icon: Code2, t: 'เขียน React ได้ระดับพื้นฐาน', s: 'รู้จัก component, state, fetch API' },
  { icon: SquareTerminal, t: 'ใช้ Terminal ได้นิดหน่อย', s: 'cd, ls, รันคำสั่ง npm' },
  { icon: MonitorCog, t: 'Windows 10/11, macOS หรือ Linux', s: 'บทที่ 4 จะพาติดตั้ง Docker Desktop' },
  { icon: GitBranch, t: 'บัญชี GitHub', s: 'ใช้ตอนทำ CI/CD ในภาค 5' },
  { icon: Globe, t: 'VPS + โดเมน (ไม่บังคับ)', s: 'ใช้ตอน deploy จริงในภาค 5 เท่านั้น' },
]

export default function Home() {
  const { done } = useProgress()
  const nextUp = modules.find((m) => !done.includes(m.slug)) ?? modules[0]
  const started = done.length > 0

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>
            Docker
            <br />
            Zero to Hero
          </h1>
          <p className="hero-sub">
            เรียน Docker ตั้งแต่ยังไม่รู้อะไรเลย จนเอาโปรเจกต์ React จริงขึ้น Production ได้ด้วยตัวเอง
          </p>
          <p className="hero-body">
            เราจะสร้างแอปเดียวกันไปตลอดทั้งคอร์ส: React + Node API + PostgreSQL ทีละขั้น ตั้งแต่ container
            แรกไปจนถึง deploy บน VPS พร้อม HTTPS และ CI/CD อัตโนมัติ
          </p>
          <div className="hero-actions">
            <Link to={`/m/${nextUp.slug}`} className="btn btn-primary btn-lg">
              {started ? `เรียนต่อ: บทที่ ${pad(nextUp.num)}` : 'เริ่มบทที่ 01'}
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link to="/cheatsheet" className="btn btn-ghost btn-lg">
              <NotebookTabs size={17} aria-hidden /> Cheatsheet
            </Link>
          </div>
          <ul className="hero-facts">
            <li>
              <strong>{modules.length}</strong> บทเรียน
            </li>
            <li>
              <strong>5</strong> ภาค
            </li>
            <li>
              <strong>Quiz</strong> ทุกบท
            </li>
          </ul>
        </div>

        <div className="hero-art" aria-hidden>
          <svg className="hero-sea" viewBox="0 0 400 320">
            <circle cx="300" cy="70" r="34" className="sea-sun" />
            <path className="sea-wave w3" d="M0 250 Q25 238 50 250 T100 250 T150 250 T200 250 T250 250 T300 250 T350 250 T400 250 V320 H0Z" />
            <path className="sea-wave w2" d="M0 268 Q25 256 50 268 T100 268 T150 268 T200 268 T250 268 T300 268 T350 268 T400 268 V320 H0Z" />
            <path className="sea-wave w1" d="M0 288 Q25 276 50 288 T100 288 T150 288 T200 288 T250 288 T300 288 T350 288 T400 288 V320 H0Z" />
          </svg>
          <div className="hero-whale">
            <Whale size={230} />
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2>
            <span className="nowrap">ปลายทางของเรา:</span> Harbor Notes
          </h2>
          <p>
            แอป to-do เล็กๆ ที่มีครบทุกชั้นแบบโปรเจกต์จริง ไฟล์ทุกไฟล์ที่เห็นในบทเรียนอยู่ในโฟลเดอร์{' '}
            <code>sample-project/</code> ของคอร์สนี้ เปิดดูและรันตามได้เลย
          </p>
        </div>
        <div className="project-grid">
          <Diagram caption="ภาพรวมระบบที่เราจะประกอบด้วย Docker Compose ในภาค 3">
            <ComposeArch />
          </Diagram>
          <FileTree title="โครงสร้างโปรเจกต์ตัวอย่าง" items={projectTree} />
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2>เส้นทางการเรียน</h2>
          <p>เรียงจากง่ายไปยาก แต่ละบทใช้เวลาประมาณ 10–20 นาที ระบบจะจำว่าคุณเรียนถึงไหนแล้ว</p>
        </div>

        <ol className="chart">
          {partsWithModules.map((part) => (
            <li key={part.id} className="port">
              <div className="port-head">
                <span className="port-mark" aria-hidden>
                  <Anchor size={16} />
                </span>
                <h3>
                  ภาค {part.id} · {part.name}
                </h3>
                <p>{part.th}</p>
              </div>
              <ul className="chart-stops">
                {part.modules.map((m) => {
                  const fin = done.includes(m.slug)
                  const isNext = m.slug === nextUp.slug && !fin
                  return (
                    <li
                      key={m.slug}
                      className="chart-stop"
                      data-done={fin || undefined}
                      data-next={isNext || undefined}
                    >
                      <Link to={`/m/${m.slug}`} className="chart-link">
                        <span className="chart-dot" aria-hidden>
                          <Check size={10} strokeWidth={3.5} />
                        </span>
                        <span className="chart-num">{pad(m.num)}</span>
                        <span className="chart-text">
                          <span className="chart-title">
                            {m.title}
                            {isNext && <span className="chart-tag">{started ? 'ถัดไป' : 'เริ่มตรงนี้'}</span>}
                          </span>
                          <span className="chart-sum">{m.summary}</span>
                        </span>
                        {fin ? (
                          <CircleCheck size={18} className="chart-done" aria-label="เรียนจบแล้ว" />
                        ) : (
                          <ArrowRight size={16} className="chart-go" aria-hidden />
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2>ก่อนออกเรือ ต้องมีอะไรบ้าง</h2>
          <p>ไม่ต้องรู้ Docker มาก่อนเลย แค่มีพื้นฐานเหล่านี้ก็พอ</p>
        </div>
        <ul className="prereqs">
          {prereqs.map(({ icon: Icon, t, s }) => (
            <li key={t}>
              <Icon size={20} aria-hidden />
              <span>
                <strong>{t}</strong>
                <span>{s}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="home-foot">
        <FolderGit2 size={16} aria-hidden />
        <p>
          โค้ดตัวอย่างทั้งหมดอยู่ใน <code>sample-project/</code> · รูปถ่ายจาก Wikimedia Commons
          พร้อมเครดิตใต้ภาพ · diagram และน้องวาฬวาดขึ้นใหม่สำหรับคอร์สนี้
        </p>
      </footer>
    </div>
  )
}
