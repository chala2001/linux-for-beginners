import { Link } from 'react-router-dom'
import type { Lab } from '../data/types'
import { useProgress } from '../lib/progress'
import { Arrow, Check, Clock } from './Icons'

export default function LabCard({ lab }: { lab: Lab }) {
  const { progress } = useProgress()
  const solved = lab.quiz.filter((_, i) => progress.quiz[`${lab.id}-${i}`]).length
  const done = progress.done[lab.id]
  const pct = Math.round((solved / lab.quiz.length) * 100)
  return (
    <Link to={`/labs/${lab.slug}`} className={`lab-card ${done ? 'is-done' : ''}`}>
      <div className="lab-card-top">
        <span className="lab-num">LAB {String(lab.id).padStart(2, '0')}</span>
        {done ? (
          <span className="pill pill-ok"><Check width={13} height={13} /> Done</span>
        ) : (
          <span className="lab-time"><Clock width={14} height={14} /> {lab.minutes} min</span>
        )}
      </div>
      <h3>{lab.title}</h3>
      <p>{lab.tagline}</p>
      <div className="chips">
        {lab.keyCommands.slice(0, 5).map((c) => (
          <code key={c}>{c}</code>
        ))}
      </div>
      <div className="lab-card-foot">
        <div className="mini-bar"><div style={{ width: `${pct}%` }} /></div>
        <span className="small muted">{solved}/{lab.quiz.length}</span>
        <Arrow className="lab-go" width={18} height={18} />
      </div>
    </Link>
  )
}
