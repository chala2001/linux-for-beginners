import type { ReactNode } from 'react'

export function md(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('`')) out.push(<code key={k++} className="ic">{t.slice(1, -1)}</code>)
    else out.push(<strong key={k++}>{t.slice(2, -2)}</strong>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
