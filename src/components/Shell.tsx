import type { ReactNode } from 'react'

const OPS = new Set(['|', '&&', '||', ';', '>', '>>', '<', '2>', '2>&1', '&', '<<'])

export function Shell({ cmd }: { cmd: string }) {
  const parts = cmd.match(/("[^"]*"|'[^']*'|\s+|[^\s"']+)/g) ?? [cmd]
  const out: ReactNode[] = []
  let expectCmd = true
  parts.forEach((p, i) => {
    if (/^\s+$/.test(p)) {
      out.push(p)
      return
    }
    let cls = 'sh-arg'
    if (p.startsWith('"') || p.startsWith("'")) cls = 'sh-str'
    else if (OPS.has(p) || /^\d?>/.test(p)) {
      cls = 'sh-op'
      expectCmd = p !== '>' && p !== '>>' && !/^\d?>/.test(p)
      out.push(<span key={i} className={cls}>{p}</span>)
      return
    } else if (expectCmd) cls = 'sh-cmd'
    else if (/^--?[\w-]/.test(p) || /^[+-][rwx]+$/.test(p)) cls = 'sh-flag'
    else if (p.startsWith('$')) cls = 'sh-var'
    else if (p.startsWith('#')) cls = 'sh-com'
    if (cls === 'sh-cmd' && p === 'sudo') expectCmd = true
    else if (cls !== 'sh-op') expectCmd = false
    out.push(<span key={i} className={cls}>{p}</span>)
  })
  return <>{out}</>
}
