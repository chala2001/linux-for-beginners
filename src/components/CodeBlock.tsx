import type { CodeLine } from '../data/types'
import CopyButton from './CopyButton'
import { Shell } from './Shell'

export default function CodeBlock({ lines, title }: { lines: CodeLine[]; title?: string }) {
  const all = lines.map((l) => l.cmd).join('\n')
  return (
    <div className="term">
      <div className="term-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="term-title">{title ?? 'bash'}</span>
        <CopyButton text={all} label={lines.length > 1 ? 'Copy all' : 'Copy'} />
      </div>
      <div className="term-body">
        {lines.map((l, i) => (
          <div className="line" key={i}>
            <div className="line-cmd">
              <span className="prompt">$</span>
              <code><Shell cmd={l.cmd} /></code>
            </div>
            {l.note && <div className="line-note"># {l.note}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
