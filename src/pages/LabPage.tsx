import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findLab, labs } from '../data/labs'
import { SectionView } from '../components/BlockView'
import CodeBlock from '../components/CodeBlock'
import Quiz from '../components/Quiz'
import Toc from '../components/Toc'
import { PracticeBanner } from '../components/PracticeCard'
import { Arrow, Back, Check, Clock, Target, Terminal } from '../components/Icons'
import { useProgress } from '../lib/progress'
import { md } from '../lib/md'
import { site } from '../site'
import NotFound from './NotFound'

export default function LabPage() {
  const { slug = '' } = useParams()
  const lab = findLab(slug)
  const { progress, setDone, visit } = useProgress()

  useEffect(() => {
    if (lab) {
      visit(lab.id)
      document.title = `Lab ${lab.id}: ${lab.title} | Linux for Beginners`
    }
    return () => {
      document.title = 'Linux for Beginners | Hands-on DevOps Labs'
    }
  }, [lab, visit])

  const toc = useMemo(() => {
    if (!lab) return []
    return [
      { id: lab.theory.id, title: lab.theory.title },
      ...(lab.setup ? [{ id: 'setup', title: 'Set up your lab' }] : []),
      ...lab.sections.map((s) => ({ id: s.id, title: s.title })),
      ...(lab.mission ? [{ id: 'mission', title: 'Mission' }] : []),
      { id: 'check', title: 'Check yourself' },
    ]
  }, [lab])

  if (!lab) return <NotFound />

  const idx = labs.indexOf(lab)
  const prev = labs[idx - 1]
  const next = labs[idx + 1]
  const solved = lab.quiz.filter((_, i) => progress.quiz[`${lab.id}-${i}`]).length
  const done = !!progress.done[lab.id]

  return (
    <div className="container lesson" key={lab.slug}>
      <Toc
        items={toc}
        extra={
          <a className="toc-cta" href={site.playground} target="_blank" rel="noreferrer">
            <Terminal width={15} height={15} /> Open terminal
          </a>
        }
      />
      <article className="lesson-main">
        <Link to="/labs" className="crumb"><Back width={15} height={15} /> All labs</Link>
        <header className="lesson-head">
          <div className="lesson-meta">
            <span className="lab-num">LAB {String(lab.id).padStart(2, '0')}</span>
            <span className="lab-time"><Clock width={14} height={14} /> {lab.minutes} min</span>
            <span className="lab-time"><Target width={14} height={14} /> {lab.quiz.length} questions</span>
          </div>
          <h1>{lab.title}</h1>
          <p className="lead">{lab.tagline}</p>
          <div className="goals">
            <span className="goals-label">After this lab you can</span>
            <ul>
              {lab.goals.map((g) => (
                <li key={g}><Check width={16} height={16} /> {md(g)}</li>
              ))}
            </ul>
          </div>
        </header>

        <SectionView s={lab.theory} n="00" />

        <PracticeBanner />

        {lab.setup && (
          <section className="lesson-section" id="setup">
            <h2><span className="sec-n">01</span>Set up your lab</h2>
            <p className="prose">Open the terminal and run this first. It creates the practice files for this lab.</p>
            <CodeBlock lines={lab.setup} title="setup" />
          </section>
        )}

        {lab.sections.map((s, i) => (
          <SectionView key={s.id} s={s} n={String(i + (lab.setup ? 2 : 1)).padStart(2, '0')} />
        ))}

        {lab.mission && (
          <section className="lesson-section mission" id="mission">
            <span className="eyebrow">Mission</span>
            <h2>{lab.mission.title}</h2>
            <p className="prose">{md(lab.mission.brief)}</p>
            <CodeBlock lines={lab.mission.steps} title="mission" />
            <div className="callout tip">
              <div className="callout-icon"><Target /></div>
              <div>
                <div className="callout-title">Done when</div>
                <p>{md(lab.mission.done)}</p>
              </div>
            </div>
          </section>
        )}

        <section className="lesson-section" id="check">
          <span className="eyebrow">Check yourself</span>
          <h2>No notes. From memory.</h2>
          <p className="prose">Try each one in the terminal first, then type your answer. Flag order doesn't matter: <code className="ic">-in</code> and <code className="ic">-i -n</code> both count.</p>
          <Quiz questions={lab.quiz} labId={lab.id} />
        </section>

        <div className={`complete ${done ? 'is-done' : ''}`}>
          <div>
            <strong>{done ? 'Lab complete' : 'Finished this lab?'}</strong>
            <span className="muted">{solved} of {lab.quiz.length} questions solved</span>
          </div>
          <button className={`btn ${done ? 'btn-ghost' : 'btn-primary'}`} onClick={() => setDone(lab.id, !done)}>
            {done ? 'Mark as not done' : <><Check width={16} height={16} /> Mark lab as done</>}
          </button>
        </div>

        <nav className="pager">
          {prev ? (
            <Link to={`/labs/${prev.slug}`} className="pager-link">
              <span className="muted small"><Back width={14} height={14} /> Lab {prev.id}</span>
              <strong>{prev.title}</strong>
            </Link>
          ) : (
            <Link to="/basics" className="pager-link">
              <span className="muted small"><Back width={14} height={14} /> Start</span>
              <strong>The Linux mental model</strong>
            </Link>
          )}
          {next ? (
            <Link to={`/labs/${next.slug}`} className="pager-link right">
              <span className="muted small">Lab {next.id} <Arrow width={14} height={14} /></span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <Link to="/exam" className="pager-link right">
              <span className="muted small">Next <Arrow width={14} height={14} /></span>
              <strong>Final exam</strong>
            </Link>
          )}
        </nav>
      </article>
    </div>
  )
}
