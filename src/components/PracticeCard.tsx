import { playgrounds } from '../site'
import { External, Terminal } from './Icons'

export function PracticeBanner({ compact = false, folder = '/tmp/lab' }: { compact?: boolean; folder?: string }) {
  const main = playgrounds[0]
  return (
    <div className={`practice ${compact ? 'compact' : ''}`}>
      <div className="practice-icon"><Terminal /></div>
      <div className="practice-text">
        <strong>Practise in a real Linux terminal</strong>
        <span>Free Ubuntu VM with root access in your browser. No install. Work inside <code className="ic">{folder}</code>.</span>
      </div>
      <a className="btn btn-primary" href={main.url} target="_blank" rel="noreferrer">
        Launch Ubuntu <External width={15} height={15} />
      </a>
    </div>
  )
}

export function PlaygroundList() {
  return (
    <div className="pg-grid">
      {playgrounds.map((p) => (
        <a key={p.name} className="pg" href={p.url} target="_blank" rel="noreferrer">
          <div className="pg-top">
            <strong>{p.name}</strong>
            <span className="pill">{p.tag}</span>
          </div>
          <p>{p.note}</p>
          <span className="pg-go">Open <External width={14} height={14} /></span>
        </a>
      ))}
    </div>
  )
}
