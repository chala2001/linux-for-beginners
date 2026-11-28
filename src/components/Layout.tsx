import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { author, site } from '../site'
import { External, Github, Linkedin, Medium, Menu, Terminal, X } from './Icons'

const nav = [
  { to: '/basics', label: 'Basics' },
  { to: '/labs', label: 'Labs' },
  { to: '/exam', label: 'Final exam' },
  { to: '/cheatsheet', label: 'Cheat sheet' },
  { to: '/instructor', label: 'Instructor' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    setOpen(false)
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="app">
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand">
            <span className="brand-mark"><Terminal width={16} height={16} /></span>
            <span>linux<span className="brand-dot">.</span>labs</span>
          </Link>
          <nav className={`nav-links ${open ? 'open' : ''}`}>
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
            <a className="btn btn-primary btn-sm nav-cta" href={site.playground} target="_blank" rel="noreferrer">
              <Terminal width={15} height={15} /> Open terminal
            </a>
          </nav>
          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="brand">
              <span className="brand-mark"><Terminal width={16} height={16} /></span>
              <span>linux<span className="brand-dot">.</span>labs</span>
            </div>
            <p className="muted small">Hands-on Linux for DevOps beginners. Built by {author.name}.</p>
          </div>
          <div className="footer-links">
            <a href={author.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={author.links.medium} target="_blank" rel="noreferrer" aria-label="Medium"><Medium /></a>
            <a href={author.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={site.playground} target="_blank" rel="noreferrer" className="small">Killercoda <External width={14} height={14} /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
