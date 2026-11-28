import { File, Folder } from 'lucide-react'

/** ขั้นตอนแบบมีลำดับ: <Steps><Step title="...">...</Step></Steps> */
export function Steps({ children }) {
  return <ol className="steps">{children}</ol>
}

export function Step({ title, children }) {
  return (
    <li className="step">
      <p className="step-title">{title}</p>
      <div className="step-body">{children}</div>
    </li>
  )
}

/**
 * แผนผังไฟล์ในโปรเจกต์
 * items: [{ name, dir?, depth, note? }]
 */
export function FileTree({ items, title }) {
  return (
    <figure className="filetree">
      {title && <figcaption>{title}</figcaption>}
      <ul>
        {items.map((it, i) => (
          <li key={i} style={{ '--depth': it.depth ?? 0 }} className={it.hl ? 'hl' : ''}>
            {it.dir ? <Folder size={15} aria-hidden /> : <File size={15} aria-hidden />}
            <span className="ft-name">{it.name}</span>
            {it.note && <span className="ft-note">{it.note}</span>}
          </li>
        ))}
      </ul>
    </figure>
  )
}

/** ตารางเปรียบเทียบแบบง่าย */
export function Table({ head, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** สรุปท้ายบท */
export function Recap({ items }) {
  return (
    <section className="recap" aria-labelledby="recap">
      <h2 id="recap">สรุปบทนี้</h2>
      <ul>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </section>
  )
}

/** อธิบายทีละบรรทัด: <Explain rows={[['FROM node:24', 'คำอธิบาย']]} /> */
export function Explain({ rows }) {
  return (
    <dl className="explain">
      {rows.map(([k, v], i) => (
        <div key={i} className="explain-row">
          <dt>
            <code>{k}</code>
          </dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
