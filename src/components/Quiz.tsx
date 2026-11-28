import { useState } from 'react'
import type { Question } from '../data/types'
import { checkCommand, checkText } from '../lib/checker'
import { md } from '../lib/md'
import { useProgress } from '../lib/progress'
import { Check, Eye, Terminal, X } from './Icons'

function answerOf(q: Question) {
  return q.type === 'mcq' ? q.options[q.answer] : q.accept[0]
}

export function QuestionCard({ q, id, index, revealAfter = 3 }: { q: Question; id: string; index: number; revealAfter?: number }) {
  const { progress, setQuiz } = useProgress()
  const [value, setValue] = useState('')
  const [picked, setPicked] = useState<number | null>(null)
  const [state, setState] = useState<'idle' | 'ok' | 'bad'>(progress.quiz[id] ? 'ok' : 'idle')
  const [hint, setHint] = useState('')
  const [reveal, setReveal] = useState(false)
  const [tries, setTries] = useState(0)
  const done = state === 'ok'

  const submit = () => {
    if (q.type === 'mcq') return
    const r = q.type === 'command' ? checkCommand(value, q.accept) : checkText(value, q.accept)
    setTries((t) => t + 1)
    if (r.ok) {
      setState('ok')
      setQuiz(id, true)
    } else {
      setState('bad')
      setHint(r.hint ?? 'Not quite.')
    }
  }

  const pick = (i: number) => {
    if (q.type !== 'mcq' || done) return
    setPicked(i)
    setTries((t) => t + 1)
    if (i === q.answer) {
      setState('ok')
      setQuiz(id, true)
    } else setState('bad')
  }

  const retry = () => {
    setState('idle')
    setValue('')
    setPicked(null)
    setReveal(false)
    setTries(0)
  }

  const label = q.type === 'command' ? 'Command' : q.type === 'mcq' ? 'Choose one' : 'Answer'
  const others = q.type !== 'mcq' ? q.accept.filter((a) => a.trim() !== value.trim()).slice(0, 2) : []

  return (
    <div className={`qcard ${done ? 'is-ok' : ''} ${state === 'bad' ? 'is-bad' : ''}`}>
      <div className="q-top">
        <span className="q-n">Q{index + 1}</span>
        <span className="q-type">{label}</span>
        {done && (
          <button className="q-ok" onClick={retry} title="Try again">
            <Check width={14} height={14} /> Solved
          </button>
        )}
      </div>
      <p className="q-text">{md(q.q)}</p>

      {q.type === 'mcq' ? (
        <div className="options">
          {q.options.map((o, i) => {
            const cls = done && i === q.answer ? 'right' : picked === i && state === 'bad' ? 'wrong' : ''
            return (
              <button key={i} className={`option ${cls}`} onClick={() => pick(i)} disabled={done}>
                <span className="opt-key">{String.fromCharCode(65 + i)}</span>
                <span>{md(o)}</span>
              </button>
            )
          })}
        </div>
      ) : (
        <form
          className="answer"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          <div className={`answer-input ${q.type === 'command' ? 'is-cmd' : ''}`}>
            {q.type === 'command' && <span className="prompt">$</span>}
            <input
              value={done && !value ? answerOf(q) : value}
              onChange={(e) => {
                setValue(e.target.value)
                if (state === 'bad') setState('idle')
              }}
              placeholder={q.type === 'command' ? 'type the command' : q.type === 'text' ? q.placeholder ?? 'your answer' : ''}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              disabled={done}
              aria-label="Your answer"
            />
          </div>
          {!done && (
            <button className="btn btn-primary" type="submit">
              <Terminal width={16} height={16} /> Check
            </button>
          )}
        </form>
      )}

      {state === 'bad' && (
        <div className="feedback bad">
          <X width={16} height={16} />
          <span>{q.type === 'mcq' ? 'Not this one. Try again.' : md(hint)}</span>
        </div>
      )}
      {state === 'bad' && q.type === 'command' && q.hint && tries >= 2 && <div className="feedback hint">Hint: {md(q.hint)}</div>}
      {done && (
        <div className="feedback ok">
          <Check width={16} height={16} />
          <span>
            Correct.
            {others.length > 0 && value && (
              <>
                {' '}Also works:{' '}
                {others.map((a, i) => (
                  <code key={i} className="ic">{a}</code>
                ))}
              </>
            )}
            {q.why && <span className="why"> {md(q.why)}</span>}
          </span>
        </div>
      )}
      {!done && tries >= revealAfter && (
        <div className="reveal">
          {reveal ? (
            <div className="feedback hint">
              Answer: <code className="ic">{answerOf(q)}</code>
              {q.why && <> {md(q.why)}</>}
            </div>
          ) : (
            <button className="btn btn-ghost btn-sm" onClick={() => setReveal(true)}>
              <Eye width={15} height={15} /> Show answer
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function Quiz({ questions, labId }: { questions: Question[]; labId: number }) {
  const { progress } = useProgress()
  const solved = questions.filter((_, i) => progress.quiz[`${labId}-${i}`]).length
  return (
    <div className="quiz">
      <div className="quiz-score">
        <div className="quiz-bar">
          <div style={{ width: `${(solved / questions.length) * 100}%` }} />
        </div>
        <span>
          {solved} / {questions.length} solved
        </span>
      </div>
      {questions.map((q, i) => (
        <QuestionCard key={`${labId}-${i}`} q={q} id={`${labId}-${i}`} index={i} />
      ))}
    </div>
  )
}
