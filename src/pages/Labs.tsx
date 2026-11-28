import { labs } from '../data/labs'
import ExamCard from '../components/ExamCard'
import LabCard from '../components/LabCard'
import { PracticeBanner } from '../components/PracticeCard'
import { useProgress } from '../lib/progress'

export default function Labs() {
  const { progress, reset } = useProgress()
  const total = labs.reduce((n, l) => n + l.quiz.length, 0)
  const solved = Object.entries(progress.quiz).filter(([k, v]) => v && !k.startsWith('exam')).length
  const done = labs.filter((l) => progress.done[l.id]).length
  return (
    <div className="container page">
      <header className="page-head">
        <span className="eyebrow">The course</span>
        <h1>All labs</h1>
        <p className="lead">Do them in order. Each one builds on the last and takes about 30 minutes.</p>
        <div className="overall">
          <div className="overall-item"><strong>{done}/{labs.length}</strong><span>labs done</span></div>
          <div className="overall-item"><strong>{solved}/{total}</strong><span>questions solved</span></div>
          <div className="overall-bar"><div style={{ width: `${(solved / total) * 100}%` }} /></div>
          {solved > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={() => confirm('Reset all your progress?') && reset()}>
              Reset
            </button>
          )}
        </div>
      </header>
      <div className="lab-grid">
        {labs.map((l) => (
          <LabCard key={l.id} lab={l} />
        ))}
      </div>
      <ExamCard />
      <PracticeBanner />
    </div>
  )
}
