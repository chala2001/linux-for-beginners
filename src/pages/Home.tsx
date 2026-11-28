import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { labs } from '../data/labs'
import LabCard from '../components/LabCard'
import ExamCard from '../components/ExamCard'
import { PlaygroundList } from '../components/PracticeCard'
import { Arrow, Bulb, Eye, Target, Terminal } from '../components/Icons'
import { author } from '../site'

const script = [
  { c: 'df -h /', o: 'Filesystem  Size  Used Avail Use% Mounted on\n/dev/xvda1   30G   28G  2.0G  94% /' },
  { c: 'du -sh /var/log/* | sort -h | tail -n 2', o: '312M\t/var/log/syslog\n2.4G\t/var/log/nginx' },
  { c: 'grep -ic "error" /var/log/nginx/error.log', o: '1843' },
]

function HeroTerminal() {
  const [step, setStep] = useState(0)
  const [chars, setChars] = useState(0)
  useEffect(() => {
    const cur = script[step % script.length]
    if (chars < cur.c.length) {
      const t = setTimeout(() => setChars(chars + 1), 38)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      if (step + 1 >= script.length * 2) return
      setStep(step + 1)
      setChars(0)
    }, 1800)
    return () => clearTimeout(t)
  }, [chars, step])

  const shown = script.slice(0, (step % script.length) + 1)
  return (
    <div className="hero-term">
      <div className="term-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="term-title">root@web-01: ~</span>
      </div>
      <div className="hero-term-body">
        {shown.map((s, i) => {
          const last = i === shown.length - 1
          const typed = last ? s.c.slice(0, chars) : s.c
          return (
            <div key={i} className="ht-block">
              <div>
                <span className="prompt">$</span> {typed}
                {last && <span className="caret" />}
              </div>
              {(!last || chars >= s.c.length) && <pre>{s.o}</pre>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const how = [
  { i: <Bulb />, t: 'Understand', d: 'A short idea with a picture. Two minutes, no heavy words.' },
  { i: <Eye />, t: 'See it', d: 'Real commands, every flag explained, and the output you should get.' },
  { i: <Terminal />, t: 'Do it', d: 'One click opens a free Ubuntu terminal with root. Type, break, retry.' },
  { i: <Target />, t: 'Prove it', d: 'Type the command from memory. Answers are checked instantly.' },
]

export default function Home() {
  const questions = labs.reduce((n, l) => n + l.quiz.length, 0)
  const minutes = labs.reduce((n, l) => n + l.minutes, 0)
  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Linux for DevOps · hands-on</span>
            <h1>
              Stop copying commands.<br />
              <span className="grad">Start understanding them.</span>
            </h1>
            <p className="lead">
              Six short labs that teach the Linux you need on real servers: finding logs, searching, permissions, troubleshooting and cron. Every flag explained, every answer checked.
            </p>
            <div className="hero-cta">
              <Link to="/basics" className="btn btn-primary btn-lg">Start with the basics <Arrow width={18} height={18} /></Link>
              <Link to={`/labs/${labs[0].slug}`} className="btn btn-ghost btn-lg">Jump to Lab 1</Link>
            </div>
            <div className="stats">
              <div><strong>{labs.length}</strong><span>labs</span></div>
              <div><strong>~{Math.round(minutes / 60)}h</strong><span>total</span></div>
              <div><strong>{questions}</strong><span>checked questions</span></div>
              <div><strong>0</strong><span>installs</span></div>
            </div>
          </div>
          <HeroTerminal />
        </div>
      </section>

      <section className="container block">
        <div className="section-head">
          <span className="eyebrow">How every lab works</span>
          <h2>Learn it, see it, do it, prove it.</h2>
        </div>
        <div className="how-grid">
          {how.map((h, i) => (
            <div className="how" key={h.t}>
              <div className="how-icon">{h.i}</div>
              <span className="how-n">0{i + 1}</span>
              <h3>{h.t}</h3>
              <p>{h.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container block">
        <Link to="/basics" className="basics-banner">
          <div>
            <span className="eyebrow">Before the labs</span>
            <h2>The Linux mental model</h2>
            <p>Kernel, shell, the filesystem tree and root, explained with pictures in about 10 minutes.</p>
          </div>
          <span className="btn btn-ghost">Read the basics <Arrow width={16} height={16} /></span>
        </Link>
      </section>

      <section className="container block" id="labs">
        <div className="section-head">
          <span className="eyebrow">The course</span>
          <h2>Six labs and a final exam.</h2>
        </div>
        <div className="lab-grid">
          {labs.map((l) => (
            <LabCard key={l.id} lab={l} />
          ))}
        </div>
        <ExamCard />
      </section>

      <section className="container block">
        <div className="section-head">
          <span className="eyebrow">Practice environment</span>
          <h2>A real terminal, right in your browser.</h2>
          <p className="muted">No install needed. Each lab has a launch button. Do everything inside <code className="ic">/tmp/lab</code> so nothing important breaks.</p>
        </div>
        <PlaygroundList />
      </section>

      <section className="container block">
        <Link to="/instructor" className="mini-author">
          <img src={author.photo} alt={author.name} />
          <div>
            <span className="eyebrow">Your instructor</span>
            <strong>{author.name}</strong>
            <span className="muted">{author.role}</span>
          </div>
          <Arrow width={18} height={18} />
        </Link>
      </section>
    </>
  )
}
