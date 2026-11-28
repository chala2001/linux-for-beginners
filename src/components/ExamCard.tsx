import { Link } from 'react-router-dom'
import { examPhases, examTotal } from '../data/exam'
import { useProgress } from '../lib/progress'
import { Arrow, Target } from './Icons'

export default function ExamCard() {
  const { progress } = useProgress()
  const score = examPhases.flatMap((p, pi) => p.tasks.map((_, ti) => `exam-${pi}-${ti}`)).filter((k) => progress.quiz[k]).length
  return (
    <Link to="/exam" className="exam-card">
      <div className="exam-card-icon"><Target /></div>
      <div className="exam-card-body">
        <span className="eyebrow">Final exam · all 6 labs</span>
        <h3>The Friday 5 PM incident</h3>
        <p>A broken server, a full disk, a stuck process. Fix it end to end, the way you would on call. {examTotal} tasks, about 40 minutes.</p>
      </div>
      <div className="exam-card-side">
        {score > 0 && <span className="pill">{score}/{examTotal}</span>}
        <span className="btn btn-primary">Start <Arrow width={16} height={16} /></span>
      </div>
    </Link>
  )
}
