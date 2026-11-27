import { useEffect, useState, type ReactNode } from 'react'

export default function Toc({ items, extra }: { items: { id: string; title: string }[]; extra?: ReactNode }) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    items.forEach((i) => {
      const el = document.getElementById(i.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [items])

  return (
    <aside className="toc">
      <div className="toc-inner">
        <span className="toc-label">On this page</span>
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            className={active === i.id ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              history.replaceState(null, '', `#${i.id}`)
            }}
          >
            {i.title}
          </a>
        ))}
        {extra}
      </div>
    </aside>
  )
}
