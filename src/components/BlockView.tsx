import type { Block, Section } from '../data/types'
import { md } from '../lib/md'
import Diagram from '../diagrams/Diagrams'
import CodeBlock from './CodeBlock'
import Output from './Output'
import { Alert, Bulb } from './Icons'

export function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case 'text':
      return <p className="prose">{md(b.body)}</p>
    case 'code':
      return <CodeBlock lines={b.lines} title={b.title} />
    case 'output':
      return <Output body={b.body} command={b.command} title={b.title} />
    case 'flags':
      return (
        <div className="flags">
          <div className="flags-head">
            <code>{b.command}</code>
            <span>flags</span>
          </div>
          <div className="flags-grid">
            {b.flags.map((f) => (
              <div className="flag" key={f.flag}>
                <code>{f.flag}</code>
                <span>{md(f.meaning)}</span>
              </div>
            ))}
          </div>
        </div>
      )
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j}>{md(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'tip':
    case 'warn':
      return (
        <div className={`callout ${b.kind}`}>
          <div className="callout-icon">{b.kind === 'tip' ? <Bulb /> : <Alert />}</div>
          <div>
            <div className="callout-title">{b.title ?? (b.kind === 'tip' ? 'Tip' : 'Careful')}</div>
            <p>{md(b.body)}</p>
          </div>
        </div>
      )
    case 'diagram':
      return <Diagram id={b.id} caption={b.caption} />
    case 'steps':
      return (
        <ol className="steps">
          {b.items.map((s, i) => (
            <li key={i}>
              <span className="step-n">{i + 1}</span>
              <span>{md(s)}</span>
            </li>
          ))}
        </ol>
      )
  }
}

export function SectionView({ s, n }: { s: Section; n?: string }) {
  return (
    <section className="lesson-section" id={s.id}>
      <h2>
        {n && <span className="sec-n">{n}</span>}
        {s.title}
      </h2>
      {s.blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </section>
  )
}
