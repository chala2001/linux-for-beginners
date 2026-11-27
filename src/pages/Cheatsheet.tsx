import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cheatsheet, symbols } from '../data/cheatsheet'
import { labs } from '../data/labs'
import CopyButton from '../components/CopyButton'
import { Search } from '../components/Icons'
import { Shell } from '../components/Shell'

export default function Cheatsheet() {
  const [q, setQ] = useState('')
  const [lab, setLab] = useState(0)
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    return cheatsheet.filter(
      (r) =>
        (!lab || r.lab === lab) &&
        (!s || `${r.command} ${r.flag} ${r.meaning} ${r.example}`.toLowerCase().includes(s)),
    )
  }, [q, lab])

  return (
    <div className="container page">
      <header className="page-head">
        <span className="eyebrow">Reference</span>
        <h1>Flag cheat sheet</h1>
        <p className="lead">Every flag from the labs in one place. Search by command, flag or what you want to do.</p>
      </header>

      <div className="cs-tools">
        <label className="search">
          <Search />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: grep, -h, ignore case, disk" autoFocus />
        </label>
        <div className="filter">
          <button className={!lab ? 'active' : ''} onClick={() => setLab(0)}>All</button>
          {labs.map((l) => (
            <button key={l.id} className={lab === l.id ? 'active' : ''} onClick={() => setLab(l.id)}>Lab {l.id}</button>
          ))}
        </div>
      </div>

      <div className="cs-list">
        {rows.map((r, i) => (
          <div className="cs-row" key={i}>
            <div className="cs-cmd">
              <code className="cs-name">{r.command}</code>
              <code className="cs-flag">{r.flag}</code>
            </div>
            <div className="cs-meaning">{r.meaning}</div>
            <div className="cs-ex">
              <code><Shell cmd={r.example} /></code>
              <CopyButton text={r.example} label="" />
            </div>
            <Link className="cs-lab" to={`/labs/${labs[r.lab - 1].slug}`}>Lab {r.lab}</Link>
          </div>
        ))}
        {!rows.length && <p className="muted empty">Nothing found. Try another word.</p>}
      </div>

      <section className="block">
        <h2 className="h-sm">Symbols you will see everywhere</h2>
        <div className="sym-grid">
          {symbols.map((s) => (
            <div className="sym" key={s.s}>
              <code>{s.s}</code>
              <span>{s.m}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
