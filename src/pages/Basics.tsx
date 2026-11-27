import { Link } from 'react-router-dom'
import { basics } from '../data/basics'
import { labs } from '../data/labs'
import { SectionView } from '../components/BlockView'
import { Arrow } from '../components/Icons'
import Toc from '../components/Toc'

export default function Basics() {
  return (
    <div className="container lesson">
      <Toc items={basics.map((s) => ({ id: s.id, title: s.title }))} />
      <article className="lesson-main">
        <header className="lesson-head">
          <span className="eyebrow">Start here · about 10 min</span>
          <h1>The Linux mental model</h1>
          <p className="lead">Before typing commands, get the big picture. Six ideas, a few pictures, and you will know where everything fits.</p>
        </header>
        {basics.map((s, i) => (
          <SectionView key={s.id} s={s} n={String(i + 1).padStart(2, '0')} />
        ))}
        <Link to={`/labs/${labs[0].slug}`} className="next-card">
          <span className="eyebrow">Ready?</span>
          <strong>Lab 1: {labs[0].title}</strong>
          <Arrow width={20} height={20} />
        </Link>
      </article>
    </div>
  )
}
