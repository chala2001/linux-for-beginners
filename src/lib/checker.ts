const ARG_FLAGS: Record<string, string> = {
  head: 'nc',
  tail: 'nc',
  grep: 'ABCemf',
  journalctl: 'unp',
  kill: 'sn',
  sort: 'kt',
  crontab: 'u',
  useradd: 'sgGdu',
  cut: 'df',
  ps: 'op',
  du: 'd',
  tar: 'fC',
  sudo: 'u',
  ssh: 'ip',
  xargs: 'n',
}

const WHOLE_FLAG = new Set(['find'])
const NO_VALUE = new Set(['-print', '-delete', '-empty', '-ls', '-print0', '-quit'])
const CONTROL = new Set(['|', '&&', '||', ';'])

interface Token {
  text: string
  quoted: boolean
  op?: boolean
}

interface Segment {
  cmd: string
  flags: string[]
  args: string[]
  redirects: string[]
}

export interface CheckResult {
  ok: boolean
  hint?: string
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = []
  let cur = ''
  let quoted = false
  let has = false
  const flush = () => {
    if (has) tokens.push({ text: cur, quoted })
    cur = ''
    quoted = false
    has = false
  }
  const op = (text: string) => {
    flush()
    tokens.push({ text, quoted: false, op: true })
  }
  for (let i = 0; i < input.length; i++) {
    const c = input[i]
    if (c === "'" || c === '"') {
      const end = input.indexOf(c, i + 1)
      const stop = end === -1 ? input.length : end
      cur += input.slice(i + 1, stop)
      quoted = true
      has = true
      i = stop
    } else if (c === '\\' && i + 1 < input.length) {
      cur += input[++i]
      has = true
    } else if (/\s/.test(c)) {
      flush()
    } else if (c === '|') {
      if (input[i + 1] === '|') {
        op('||')
        i++
      } else op('|')
    } else if (c === '&') {
      if (input[i + 1] === '&') {
        op('&&')
        i++
      } else op('&')
    } else if (c === ';') {
      op(';')
    } else if (c === '>' || c === '<') {
      let fd = ''
      if (has && /^\d$/.test(cur) && !quoted) {
        fd = cur
        cur = ''
        has = false
      }
      flush()
      let sym = c
      if (input[i + 1] === c) {
        sym += c
        i++
      }
      if (input[i + 1] === '&') {
        let j = i + 2
        let target = ''
        while (j < input.length && /\d/.test(input[j])) target += input[j++]
        tokens.push({ text: `${fd}${sym}&${target}`, quoted: false, op: true })
        i = j - 1
      } else {
        tokens.push({ text: fd + sym, quoted: false, op: true })
      }
    } else {
      cur += c
      has = true
    }
  }
  flush()
  return tokens
}

function normPath(s: string): string {
  if (s.length > 1 && s.endsWith('/')) return s.replace(/\/+$/, '')
  return s
}

function parseSegment(tokens: Token[]): Segment {
  const seg: Segment = { cmd: '', flags: [], args: [], redirects: [] }
  let list = [...tokens]
  while (list.length && list[0].text === 'sudo' && list.length > 1 && !list[1].text.startsWith('-')) {
    list = list.slice(1)
  }
  for (let i = 0; i < list.length; i++) {
    const t = list[i]
    if (t.op) {
      if (/[<>]/.test(t.text)) {
        if (t.text.includes('&')) seg.redirects.push(t.text)
        else {
          const target = list[i + 1]
          seg.redirects.push(t.text + (target ? normPath(target.text) : ''))
          i++
        }
      } else if (t.text === '&') {
        seg.redirects.push('&')
      }
      continue
    }
    if (!seg.cmd) {
      seg.cmd = t.text
      continue
    }
    const cmd = seg.cmd
    const text = t.text
    if (!t.quoted && text.startsWith('--') && text.length > 2) {
      seg.flags.push(text)
      continue
    }
    if (!t.quoted && text.startsWith('-') && text.length > 1) {
      if (WHOLE_FLAG.has(cmd)) {
        if (text === '-exec' || text === '-execdir') {
          const parts: string[] = []
          i++
          while (i < list.length && list[i].text !== ';' && list[i].text !== '+') {
            parts.push(list[i].text)
            i++
          }
          seg.flags.push(`${text}=${parts.join(' ')}`)
          continue
        }
        const next = list[i + 1]
        if (next && !next.op && !NO_VALUE.has(text)) {
          seg.flags.push(`${text}=${next.text}`)
          i++
        } else {
          seg.flags.push(text)
        }
        continue
      }
      if (/^-\d+$/.test(text)) {
        if (cmd === 'head' || cmd === 'tail') seg.flags.push(`n=${text.slice(1)}`)
        else seg.flags.push(text.slice(1))
        continue
      }
      if (cmd === 'kill' && /^-[A-Z]+$/.test(text)) {
        seg.flags.push(text.slice(1))
        continue
      }
      const letters = text.slice(1)
      const takes = ARG_FLAGS[cmd] ?? ''
      for (let k = 0; k < letters.length; k++) {
        const ch = letters[k]
        if (takes.includes(ch)) {
          let value = letters.slice(k + 1)
          if (!value && list[i + 1]) {
            value = list[i + 1].text
            i++
          }
          seg.flags.push(`${ch}=${value}`)
          break
        }
        seg.flags.push(ch)
      }
      continue
    }
    seg.args.push(normPath(text))
  }
  if (seg.cmd === 'kill') {
    seg.flags = seg.flags.map((f) => {
      if (f === 's=KILL' || f === 's=SIGKILL' || f === 'KILL' || f === 'SIGKILL' || f === '-9') return '9'
      if (f === 's=TERM' || f === 's=SIGTERM' || f === 'TERM' || f === 'SIGTERM') return '15'
      return f
    })
    if (!seg.flags.some((f) => /^\d+$/.test(f) || /^[A-Z]+$/.test(f) || f.startsWith('s='))) seg.flags.push('15')
  }
  seg.flags = [...new Set(seg.flags)].sort()
  seg.redirects.sort()
  return seg
}

interface Parsed {
  ops: string[]
  segments: Segment[]
}

function parse(input: string): Parsed {
  const clean = input
    .trim()
    .replace(/^[$#]\s+/, '')
    .replace(/[;\s]+$/, '')
  const tokens = tokenize(clean)
  const ops: string[] = []
  const segments: Segment[] = []
  let cur: Token[] = []
  for (const t of tokens) {
    if (t.op && CONTROL.has(t.text)) {
      segments.push(parseSegment(cur))
      ops.push(t.text)
      cur = []
    } else cur.push(t)
  }
  segments.push(parseSegment(cur))
  return { ops, segments: segments.filter((s) => s.cmd) }
}

const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i])

function score(a: Parsed, b: Parsed): { ok: boolean; level: number; hint: string } {
  if (a.segments.length !== b.segments.length || !same(a.ops, b.ops)) {
    const cmdsA = a.segments.map((s) => s.cmd)
    const cmdsB = b.segments.map((s) => s.cmd)
    const shared = cmdsA.filter((c) => cmdsB.includes(c)).length
    return {
      ok: false,
      level: shared > 0 ? 1 : 0,
      hint:
        b.segments.length > 1
          ? `This one needs ${b.segments.length} commands joined with ${[...new Set(b.ops)].map((o) => `\`${o}\``).join(' and ')}.`
          : 'This can be done with one command.',
    }
  }
  for (let i = 0; i < a.segments.length; i++) {
    const x = a.segments[i]
    const y = b.segments[i]
    const where = a.segments.length > 1 ? ` (command ${i + 1})` : ''
    if (x.cmd !== y.cmd) return { ok: false, level: 1, hint: `Think again about which command to use${where}.` }
    if (!same(x.flags, y.flags)) {
      const missing = y.flags.length > x.flags.length
      return {
        ok: false,
        level: 3,
        hint: `Right command${where}. ${missing ? 'You are missing a flag.' : 'Check your flags.'}`,
      }
    }
    if (!same(x.args, y.args)) return { ok: false, level: 4, hint: `Flags look good${where}. Check the file, folder or pattern.` }
    if (!same(x.redirects, y.redirects)) return { ok: false, level: 5, hint: `Almost there${where}. Check the redirect (\`>\`, \`>>\`, \`2>\`).` }
  }
  return { ok: true, level: 9, hint: '' }
}

export function checkCommand(input: string, accept: string[]): CheckResult {
  if (!input.trim()) return { ok: false, hint: 'Type a command first.' }
  const mine = parse(input)
  let best = { ok: false, level: -1, hint: 'Not quite. Try again.' }
  for (const a of accept) {
    const r = score(mine, parse(a))
    if (r.ok) return { ok: true }
    if (r.level > best.level) best = r
  }
  return { ok: false, hint: best.hint }
}

export function checkText(input: string, accept: string[]): CheckResult {
  const norm = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[`'"]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/(.)\/+$/, '$1')
      .replace(/[.!]$/, '')
  if (!input.trim()) return { ok: false, hint: 'Type an answer first.' }
  const v = norm(input)
  return accept.some((a) => norm(a) === v) ? { ok: true } : { ok: false, hint: 'Not quite. Try again.' }
}
