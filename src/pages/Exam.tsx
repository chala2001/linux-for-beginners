import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { examPhases, examSetup, examTotal } from '../data/exam'
import { labs } from '../data/labs'
import CodeBlock from '../components/CodeBlock'
import { QuestionCard } from '../components/Quiz'
import Toc from '../components/Toc'
import { PracticeBanner } from '../components/PracticeCard'
import { Alert, Bulb, Check, Clock, Target, Terminal } from '../components/Icons'
import { useProgress } from '../lib/progress'
import { md } from '../lib/md'
import { site } from '../site'

function grade(score: number) {
  const p = score / examTotal
  if (p === 1) return { t: 'Incident closed. Perfect run.', s: 'You can handle a real server on your own. Ship it.' }
  if (p >= 0.75) return { t: 'Strong. Almost on-call ready.', s: 'Redo the tasks you missed from memory, then try again tomorrow.' }
  if (p >= 0.4) return { t: 'Good start.', s: 'Go back to the labs shown on the tasks you missed, then retry.' }
  return { t: 'Keep going.', s: 'Work through the labs once more. Every task shows which lab it comes from.' }
}

export default function Exam() {
  const { progress } = useProgress()
  const keys = examPhases.flatMap((p, pi) => p.tasks.map((_, ti) => `exam-${pi}-${ti}`))
  const score = keys.filter((k) => progress.quiz[k]).length
  const g = grade(score)
  let n = 0

  useEffect(() => {
    document.title = 'Final exam | Linux for Beginners'
    return () => {
      document.title = 'Linux for Beginners | Hands-on DevOps Labs'
    }
  }, [])

  const toc = [
    { id: 'brief', title: 'The incident' },
    { id: 'setup', title: 'Set up the server' },
    ...examPhases.map((p, i) => ({ id: p.id, title: `${i + 1}. ${p.title}` })),
    { id: 'result', title: 'Your result' },
  ]

  return (
    <div className="container lesson">
      <Toc
        items={toc}
        extra={
          <a className="toc-cta" href={site.playground} target="_blank" rel="noreferrer">
            <Terminal width={15} height={15} /> Open terminal
          </a>
        }
      />
      <article className="lesson-main">
        <header className="lesson-head">
          <div className="lesson-meta">
            <span className="lab-num">FINAL EXAM</span>
            <span className="lab-time"><Clock width={14} height={14} /> 40 min</span>
            <span className="lab-time"><Target width={14} height={14} /> {examTotal} tasks · all 6 labs</span>
          </div>
          <h1>The Friday 5 PM incident</h1>
          <p className="lead">One real server, one broken app, and you are on call. Use every skill from the six labs, in the order a DevOps engineer really would.</p>
        </header>

        <section className="lesson-section" id="brief">
          <div className="incident">
            <div className="incident-head">
              <span className="sev">SEV-2</span>
              <span className="mono small">#alerts · web-01</span>
            </div>
            <p><strong>Users report the app on web-01 is slow and failing.</strong> Logs mention errors, the disk might be full, and something old is still running. Find the cause, fix it safely, and make sure it does not happen again.</p>
          </div>
          <div className="exam-rules">
            <div><Terminal width={18} height={18} /><span>Do every task in the real terminal first, then type your command here.</span></div>
            <div><Bulb width={18} height={18} /><span>Stuck? Open <strong>How to think</strong>. It guides you without giving the answer.</span></div>
            <div><Check width={18} height={18} /><span>After one try you can reveal the answer. Every answer explains why it works.</span></div>
          </div>
        </section>

        <section className="lesson-section" id="setup">
          <h2><span className="sec-n">00</span>Set up the broken server</h2>
          <p className="prose">Open a fresh Ubuntu terminal and paste this. It builds the incident inside <code className="ic">/tmp/exam</code>.</p>
          <CodeBlock lines={examSetup} title="exam setup" />
          <div className="callout warn">
            <div className="callout-icon"><Alert /></div>
            <div>
              <div className="callout-title">Real PIDs differ</div>
              <p>Your <code className="ic">sleep</code> PID will not be 4321. Use your real one in the terminal, but type 4321 here.</p>
            </div>
          </div>
          <PracticeBanner folder="/tmp/exam" />
        </section>

        {examPhases.map((p, pi) => (
          <section className="lesson-section" id={p.id} key={p.id}>
            <span className="eyebrow">Phase {pi + 1} of {examPhases.length}</span>
            <h2>{p.title}</h2>
            <p className="prose">{md(p.story)}</p>
            <div className="quiz">
              {p.tasks.map((t, ti) => {
                const i = n++
                return (
                  <div className="exam-task" key={ti}>
                    <QuestionCard q={t.question} id={`exam-${pi}-${ti}`} index={i} revealAfter={1} />
                    <div className="exam-meta">
                      <details className="think">
                        <summary><Bulb width={15} height={15} /> How to think</summary>
                        <p>{md(t.think)}</p>
                      </details>
                      {t.lab > 0 && (
                        <Link className="exam-lab" to={`/labs/${labs[t.lab - 1].slug}`}>Lab {t.lab}</Link>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}

        <section className="lesson-section" id="result">
          <div className={`result ${score === examTotal ? 'is-perfect' : ''}`}>
            <div className="result-score">
              <strong>{score}</strong>
              <span>/ {examTotal}</span>
            </div>
            <div>
              <h2>{g.t}</h2>
              <p className="prose">{g.s}</p>
              <div className="quiz-bar"><div style={{ width: `${(score / examTotal) * 100}%` }} /></div>
            </div>
          </div>
          <h3 className="h-sm loop-title">The loop you just used</h3>
          <ol className="steps">
            <li><span className="step-n">1</span><span><strong>Look</strong>: <code className="ic">ls -ltrh</code>, <code className="ic">tail -n</code></span></li>
            <li><span className="step-n">2</span><span><strong>Read the logs</strong>: <code className="ic">grep -in</code>, <code className="ic">find -name</code></span></li>
            <li><span className="step-n">3</span><span><strong>Check health</strong>: <code className="ic">df -h</code>, <code className="ic">du -sh | sort -h</code></span></li>
            <li><span className="step-n">4</span><span><strong>Fix safely</strong>: backup with <code className="ic">cp</code>, <code className="ic">&gt;&gt;</code>, <code className="ic">chmod</code></span></li>
            <li><span className="step-n">5</span><span><strong>Stop what is stuck</strong>: <code className="ic">pgrep</code>, <code className="ic">kill</code>, <code className="ic">ss -tulnp</code></span></li>
            <li><span className="step-n">6</span><span><strong>Make it stick</strong>: <code className="ic">export</code>, <code className="ic">crontab -e</code></span></li>
          </ol>
        </section>
      </article>
    </div>
  )
}
