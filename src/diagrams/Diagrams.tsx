import { useEffect, useState, type ReactNode } from 'react'
import type { DiagramId } from '../data/types'

const QUERY = '(max-width: 640px)'

function useNarrow() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return narrow
}

function Frame({ w, h, children, label }: { w: number; h: number; children: ReactNode; label: string }) {
  return (
    <svg className="dg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="dg-ahead" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

type D = { m: boolean }

function KernelLayers({ m }: D) {
  const W = m ? 360 : 720
  const widths = m ? [170, 230, 286, 334, 352] : [220, 340, 460, 580, 700]
  const layers = [
    { t: 'You', s: 'type a command', c: 'acc' },
    { t: 'Shell (bash)', s: m ? 'reads and runs your command' : 'reads your command, finds the program', c: 'mint' },
    { t: 'Programs', s: 'ls · grep · nginx · docker · java', c: 'blue' },
    { t: 'Kernel', s: m ? 'processes · memory · files · network' : 'processes · memory · files · network · devices', c: 'acc' },
    { t: 'Hardware', s: 'CPU · RAM · disk · network card', c: 'muted' },
  ]
  const cx = W / 2
  return (
    <Frame w={W} h={346} label="Layers from user to hardware">
      {layers.map((l, i) => {
        const y = 10 + i * 68
        const w = widths[i]
        return (
          <g key={l.t}>
            <rect x={(W - w) / 2} y={y} width={w} height={52} rx={12} className={`dg-box dg-${l.c}`} />
            <text x={cx} y={y + 23} className="dg-t dg-b" textAnchor="middle">{l.t}</text>
            <text x={cx} y={y + 41} className="dg-m" textAnchor="middle">{l.s}</text>
            {i < layers.length - 1 && <line x1={cx + w / 2 - 20} y1={y + 52} x2={cx + w / 2 - 20} y2={y + 68} className="dg-line" markerEnd="url(#ah)" />}
          </g>
        )
      })}
      <text x={cx + widths[2] / 2 - 30} y={209} className="dg-m dg-mono dg-small" textAnchor="end">system calls</text>
    </Frame>
  )
}

const fsKids = [
  { n: '/etc', s: 'configs', c: 'acc' },
  { n: '/var', s: 'log · lib', c: 'mint' },
  { n: '/home', s: 'users', c: '' },
  { n: '/root', s: 'root home', c: '' },
  { n: '/tmp', s: 'practise', c: 'blue' },
  { n: '/mnt', s: 'disks', c: '' },
  { n: '/opt', s: 'apps', c: '' },
  { n: '/proc', s: 'live info', c: '' },
]

function FsTree({ m }: D) {
  if (m) {
    const rows = [
      { d: 0, n: 'etc', s: 'configs: WHERE you fix it', c: 'acc' },
      { d: 0, n: 'var', s: '', c: '' },
      { d: 1, n: 'log', s: 'logs: WHY it broke', c: 'mint' },
      { d: 1, n: 'lib', s: 'app data', c: '' },
      { d: 0, n: 'home', s: 'users', c: '' },
      { d: 0, n: 'root', s: 'root user home', c: '' },
      { d: 0, n: 'tmp', s: 'safe to practise', c: 'blue' },
      { d: 0, n: 'mnt', s: 'extra disks', c: '' },
      { d: 0, n: 'opt', s: 'third-party apps', c: '' },
      { d: 0, n: 'proc', s: 'live kernel info', c: '' },
    ]
    const y0 = 62
    const rh = 32
    return (
      <Frame w={360} h={y0 + rows.length * rh + 20} label="Linux filesystem tree">
        <rect x={10} y={10} width={44} height={34} rx={8} className="dg-box dg-acc" />
        <text x={32} y={33} className="dg-t dg-b dg-mono" textAnchor="middle">/</text>
        <line x1={32} y1={44} x2={32} y2={y0 + 9 * rh + 12} className="dg-line" />
        <line x1={62} y1={y0 + 1 * rh + 22} x2={62} y2={y0 + 3 * rh + 12} className="dg-line" />
        {rows.map((r, i) => {
          const cy = y0 + i * rh + 12
          const x0 = r.d ? 62 : 32
          const tx = x0 + 22
          return (
            <g key={i}>
              <line x1={x0} y1={cy} x2={x0 + 16} y2={cy} className="dg-line" />
              {r.c && <rect x={tx - 6} y={cy - 13} width={r.n.length * 9.5 + 22} height={26} rx={6} className={`dg-box dg-${r.c}`} />}
              <text x={tx} y={cy + 5} className={`dg-t dg-b dg-mono ${r.c ? `dg-${r.c}-t` : ''}`}>/{r.n}</text>
              {r.s && <text x={150} y={cy + 5} className="dg-m">{r.s}</text>}
            </g>
          )
        })}
      </Frame>
    )
  }
  return (
    <Frame w={720} h={300} label="Linux filesystem tree">
      <rect x={320} y={10} width={80} height={44} rx={10} className="dg-box dg-acc" />
      <text x={360} y={38} className="dg-t dg-b dg-mono" textAnchor="middle">/</text>
      <line x1={360} y1={54} x2={360} y2={80} className="dg-line" />
      <line x1={60} y1={80} x2={676} y2={80} className="dg-line" />
      {fsKids.map((k, i) => {
        const x = 20 + i * 88
        return (
          <g key={k.n}>
            <line x1={x + 40} y1={80} x2={x + 40} y2={98} className="dg-line" />
            <rect x={x} y={98} width={80} height={52} rx={10} className={`dg-box ${k.c ? `dg-${k.c}` : ''}`} />
            <text x={x + 40} y={121} className="dg-t dg-b dg-mono" textAnchor="middle">{k.n}</text>
            <text x={x + 40} y={139} className="dg-m" textAnchor="middle">{k.s}</text>
          </g>
        )
      })}
      <line x1={148} y1={150} x2={148} y2={180} className="dg-line" />
      <line x1={110} y1={180} x2={186} y2={180} className="dg-line" />
      <rect x={70} y={194} width={80} height={36} rx={8} className="dg-box dg-mint" />
      <text x={110} y={217} className="dg-t dg-mono" textAnchor="middle">log</text>
      <rect x={160} y={194} width={70} height={36} rx={8} className="dg-box" />
      <text x={195} y={217} className="dg-t dg-mono" textAnchor="middle">lib</text>
      <line x1={110} y1={180} x2={110} y2={194} className="dg-line" />
      <line x1={186} y1={180} x2={186} y2={194} className="dg-line" />
      <text x={60} y={260} className="dg-t dg-acc-t">/etc = WHERE you fix it</text>
      <text x={60} y={284} className="dg-t dg-mint-t">/var/log = WHY it broke</text>
      <text x={420} y={260} className="dg-m">No C: or D: drives.</text>
      <text x={420} y={284} className="dg-m">Everything hangs from /</text>
    </Frame>
  )
}

const anatomyParts = [
  { w: 70, t: 'grep', l: 'command', s: 'what to run', c: 'acc' },
  { w: 120, t: '-i -n', l: 'flags', s: 'how to run it', c: 'mint' },
  { w: 110, t: '"error"', l: 'argument', s: 'what to look for', c: 'blue' },
  { w: 110, t: 'app.log', l: 'argument', s: 'where to look', c: 'blue' },
]

function Anatomy({ m }: D) {
  if (m) {
    return (
      <Frame w={360} h={262} label="Parts of a command">
        <text x={180} y={24} className="dg-t dg-b dg-mono" textAnchor="middle">grep -i -n "error" app.log</text>
        {anatomyParts.map((p, i) => {
          const y = 44 + i * 54
          return (
            <g key={p.t}>
              <rect x={10} y={y} width={120} height={42} rx={10} className={`dg-box dg-${p.c}`} />
              <text x={70} y={y + 26} className="dg-t dg-b dg-mono" textAnchor="middle">{p.t}</text>
              <line x1={136} y1={y + 21} x2={166} y2={y + 21} className="dg-line" markerEnd="url(#ah)" />
              <text x={176} y={y + 17} className={`dg-t dg-b dg-${p.c}-t`}>{p.l}</text>
              <text x={176} y={y + 35} className="dg-m">{p.s}</text>
            </g>
          )
        })}
      </Frame>
    )
  }
  let x = 40
  return (
    <Frame w={560} h={200} label="Parts of a command">
      {anatomyParts.map((p) => {
        const px = x
        x += p.w + 20
        return (
          <g key={p.t}>
            <rect x={px} y={30} width={p.w} height={50} rx={10} className={`dg-box dg-${p.c}`} />
            <text x={px + p.w / 2} y={61} className="dg-t dg-b dg-mono" textAnchor="middle">{p.t}</text>
            <line x1={px + p.w / 2} y1={86} x2={px + p.w / 2} y2={116} className="dg-line" markerEnd="url(#ah)" />
            <text x={px + p.w / 2} y={140} className={`dg-t dg-b dg-${p.c}-t`} textAnchor="middle">{p.l}</text>
            <text x={px + p.w / 2} y={160} className="dg-m" textAnchor="middle">{p.s}</text>
          </g>
        )
      })}
    </Frame>
  )
}

const lsCols = [
  { x: 20, w: 18, t: '-', l: 'type', c: 'acc' },
  { x: 40, w: 108, t: 'rw-r--r--', l: 'permissions', c: 'mint' },
  { x: 156, w: 18, t: '1', l: 'links', c: '' },
  { x: 182, w: 48, t: 'root', l: 'owner', c: 'blue' },
  { x: 238, w: 48, t: 'root', l: 'group', c: 'blue' },
  { x: 294, w: 42, t: '12K', l: 'size', c: 'acc' },
  { x: 344, w: 138, t: 'Nov 27 10:02', l: 'last changed', c: '' },
  { x: 490, w: 96, t: 'dpkg.log', l: 'name', c: 'mint' },
]

function LsColumns({ m }: D) {
  if (m) {
    return (
      <Frame w={360} h={60 + lsCols.length * 30} label="Columns of ls -l output">
        <rect x={6} y={8} width={348} height={36} rx={8} className="dg-box" />
        <text x={180} y={31} className="dg-t dg-mono dg-xs" textAnchor="middle">-rw-r--r-- 1 root root 12K Nov 27 10:02 dpkg.log</text>
        {lsCols.map((c, i) => {
          const y = 66 + i * 30
          return (
            <g key={i}>
              <rect x={10} y={y - 14} width={130} height={24} rx={6} className="dg-box" />
              <text x={22} y={y + 3} className={`dg-t dg-mono ${c.c ? `dg-${c.c}-t` : ''}`}>{c.t}</text>
              <line x1={148} y1={y - 2} x2={176} y2={y - 2} className="dg-line dg-thin" />
              <text x={186} y={y + 3} className="dg-t">{c.l}</text>
            </g>
          )
        })}
      </Frame>
    )
  }
  return (
    <Frame w={610} h={150} label="Columns of ls -l output">
      <rect x={10} y={20} width={590} height={44} rx={10} className="dg-box" />
      {lsCols.map((c, i) => (
        <g key={i}>
          <text x={c.x + c.w / 2} y={48} className={`dg-t dg-mono ${c.c ? `dg-${c.c}-t` : ''}`} textAnchor="middle">{c.t}</text>
          <line x1={c.x + c.w / 2} y1={70} x2={c.x + c.w / 2} y2={i % 2 ? 112 : 88} className="dg-line dg-thin" />
          <text x={c.x + c.w / 2} y={i % 2 ? 128 : 104} className="dg-m" textAnchor="middle">{c.l}</text>
        </g>
      ))}
    </Frame>
  )
}

function Redirect({ m }: D) {
  const rows = [
    { op: '>', cls: 'red', before: ['hello'], after: ['world'], strike: true, l: '>  overwrites', s: 'old content is gone' },
    { op: '>>', cls: 'mint', before: ['hello'], after: ['hello', 'world'], strike: false, l: '>>  appends', s: 'adds to the end' },
  ]
  const W = m ? 360 : 640
  const rh = m ? 150 : 116
  return (
    <Frame w={W} h={rows.length * rh + 4} label="Overwrite versus append">
      {rows.map((r, i) => {
        const y = i * rh
        const bw = m ? 130 : 160
        const ax = m ? 200 : 260
        return (
          <g key={r.op}>
            <text x={m ? 10 : 20} y={y + 24} className="dg-t dg-b dg-mono">
              echo "world" <tspan className={`dg-${r.cls}-t`}>{r.op}</tspan> notes.txt
            </text>
            <rect x={m ? 10 : 20} y={y + 38} width={bw} height={62} rx={10} className="dg-box" />
            <text x={m ? 24 : 36} y={y + 64} className={`dg-mono ${r.strike ? 'dg-m dg-strike' : 'dg-t'}`}>{r.before[0]}</text>
            <line x1={(m ? 10 : 20) + bw + 8} y1={y + 69} x2={ax - 8} y2={y + 69} className="dg-line" markerEnd="url(#ah)" />
            <rect x={ax} y={y + 38} width={bw} height={62} rx={10} className={`dg-box dg-${r.cls}`} />
            {r.after.map((a, k) => (
              <text key={k} x={ax + 14} y={y + 64 + k * 22} className={`dg-t dg-mono ${k === 1 ? 'dg-mint-t' : ''}`}>{a}</text>
            ))}
            {m ? (
              <text x={10} y={y + 124} className={`dg-t dg-b dg-${r.cls}-t`}>
                {r.l} <tspan className="dg-m" dx={6}>{r.s}</tspan>
              </text>
            ) : (
              <>
                <text x={440} y={y + 64} className={`dg-t dg-b dg-${r.cls}-t`}>{r.l}</text>
                <text x={440} y={y + 84} className="dg-m">{r.s}</text>
              </>
            )}
          </g>
        )
      })}
    </Frame>
  )
}

const pipeBoxes = [
  { t: 'cat app.log', s: '5 lines', c: 'blue' },
  { t: 'grep -i error', s: 'keeps 2 lines', c: 'mint' },
  { t: 'wc -l', s: 'counts them', c: 'acc' },
]

function PipeFlow({ m }: D) {
  if (m) {
    return (
      <Frame w={360} h={344} label="Pipes send output to the next command">
        {pipeBoxes.map((b, i) => {
          const y = 10 + i * 96
          return (
            <g key={b.t}>
              <rect x={70} y={y} width={220} height={60} rx={12} className={`dg-box dg-${b.c}`} />
              <text x={180} y={y + 27} className="dg-t dg-b dg-mono" textAnchor="middle">{b.t}</text>
              <text x={180} y={y + 46} className="dg-m" textAnchor="middle">{b.s}</text>
              <line x1={180} y1={y + 64} x2={180} y2={y + 90} className="dg-line" markerEnd="url(#ah)" />
              {i < 2 && <text x={196} y={y + 83} className="dg-t dg-b dg-acc-t dg-mono">|</text>}
            </g>
          )
        })}
        <text x={180} y={318} className="dg-t dg-b dg-mono dg-acc-t dg-big" textAnchor="middle">2</text>
        <text x={180} y={338} className="dg-m dg-small" textAnchor="middle">left output becomes right input</text>
      </Frame>
    )
  }
  return (
    <Frame w={680} h={170} label="Pipes send output to the next command">
      {pipeBoxes.map((b, i) => {
        const x = 20 + i * 230
        return (
          <g key={b.t}>
            <rect x={x} y={30} width={180} height={64} rx={12} className={`dg-box dg-${b.c}`} />
            <text x={x + 90} y={58} className="dg-t dg-b dg-mono" textAnchor="middle">{b.t}</text>
            <text x={x + 90} y={78} className="dg-m" textAnchor="middle">{b.s}</text>
            {i < 2 && (
              <g>
                <line x1={x + 186} y1={62} x2={x + 244} y2={62} className="dg-line" markerEnd="url(#ah)" />
                <text x={x + 215} y={52} className="dg-t dg-b dg-acc-t dg-mono" textAnchor="middle">|</text>
              </g>
            )}
          </g>
        )
      })}
      <text x={570} y={130} className="dg-t dg-b dg-mono dg-acc-t" textAnchor="middle">2</text>
      <text x={340} y={150} className="dg-m" textAnchor="middle">output of the left side becomes input of the right side</text>
    </Frame>
  )
}

function TwoPanels({ m, w, h, label, children }: D & { w: number; h: number; label: string; children: [ReactNode, ReactNode] }) {
  const half = w / 2
  if (m) {
    return (
      <Frame w={half} h={h * 2 - 10} label={label}>
        {children[0]}
        <g transform={`translate(${-half}, ${h - 10})`}>{children[1]}</g>
      </Frame>
    )
  }
  return (
    <Frame w={w} h={h} label={label}>
      {children[0]}
      {children[1]}
    </Frame>
  )
}

function GrepVsFind({ m }: D) {
  return (
    <TwoPanels m={m} w={680} h={240} label="grep searches inside files, find searches file names">
      <g>
        <rect x={10} y={10} width={320} height={220} rx={14} className="dg-box dg-mint" />
        <text x={30} y={40} className="dg-t dg-b dg-mint-t">grep: looks INSIDE files</text>
        <rect x={30} y={56} width={280} height={150} rx={8} className="dg-box" />
        {['INFO app started', 'ERROR db timeout', 'WARN slow query', 'error disk full', 'INFO request ok'].map((l, i) => (
          <g key={l}>
            {(i === 1 || i === 3) && <rect x={40} y={68 + i * 26} width={260} height={22} rx={4} className="dg-hl" />}
            <text x={50} y={84 + i * 26} className={`dg-mono ${i === 1 || i === 3 ? 'dg-t' : 'dg-m'}`}>{l}</text>
          </g>
        ))}
        <text x={170} y={222} className="dg-m dg-mono dg-small" textAnchor="middle">grep -i error</text>
      </g>
      <g>
        <rect x={350} y={10} width={320} height={220} rx={14} className="dg-box dg-acc" />
        <text x={370} y={40} className="dg-t dg-b dg-acc-t">find: looks at NAMES</text>
        {[
          { d: 0, n: '/tmp/lab/', mt: false },
          { d: 1, n: 'logs/', mt: false },
          { d: 2, n: 'app.log', mt: true },
          { d: 2, n: 'app2.log', mt: true },
          { d: 1, n: 'notes.txt', mt: false },
          { d: 1, n: 'hello.sh', mt: false },
        ].map((f, i) => (
          <g key={i}>
            {f.mt && <rect x={372 + f.d * 22} y={60 + i * 23} width={110} height={21} rx={4} className="dg-hl dg-hl-acc" />}
            <text x={380 + f.d * 22} y={75 + i * 23} className={`dg-mono ${f.mt ? 'dg-t' : 'dg-m'}`}>{f.d ? '└ ' : ''}{f.n}</text>
          </g>
        ))}
        <text x={510} y={218} className="dg-m dg-mono dg-small" textAnchor="middle">find -name "*.log"</text>
      </g>
    </TwoPanels>
  )
}

function PermissionBits({ m }: D) {
  const W = m ? 360 : 700
  const gw = m ? 106 : 180
  const gx = (i: number) => (m ? 12 + i * 116 : 90 + i * 200)
  const groups = [
    { bits: 'rwx', who: m ? 'user' : 'user (owner)', sum: '4+2+1', n: '7', c: 'acc' },
    { bits: 'r-x', who: 'group', sum: '4+0+1', n: '5', c: 'mint' },
    { bits: 'r--', who: 'others', sum: '4+0+0', n: '4', c: 'blue' },
  ]
  return (
    <Frame w={W} h={270} label="Permission bits to numbers">
      {!m && (
        <g>
          <rect x={20} y={30} width={50} height={56} rx={10} className="dg-box" />
          <text x={45} y={65} className="dg-t dg-b dg-mono" textAnchor="middle">-</text>
          <text x={45} y={108} className="dg-m" textAnchor="middle">type</text>
        </g>
      )}
      {groups.map((g, gi) => {
        const x = gx(gi)
        const step = gw / 3
        return (
          <g key={g.who}>
            <rect x={x} y={30} width={gw} height={56} rx={10} className={`dg-box dg-${g.c}`} />
            {g.bits.split('').map((b, i) => (
              <text key={i} x={x + step / 2 + i * step} y={66} className={`dg-t dg-b dg-mono dg-big ${b === '-' ? 'dg-dim' : ''}`} textAnchor="middle">{b}</text>
            ))}
            <text x={x + gw / 2} y={108} className={`dg-t dg-b dg-${g.c}-t`} textAnchor="middle">{g.who}</text>
            <text x={x + gw / 2} y={136} className="dg-m dg-mono" textAnchor="middle">{g.sum}</text>
            <line x1={x + gw / 2} y1={144} x2={x + gw / 2} y2={164} className="dg-line" markerEnd="url(#ah)" />
            <text x={x + gw / 2} y={198} className={`dg-t dg-b dg-mono dg-huge dg-${g.c}-t`} textAnchor="middle">{g.n}</text>
          </g>
        )
      })}
      <text x={W / 2} y={240} className="dg-t dg-mono" textAnchor="middle">r = 4   w = 2   x = 1   - = 0</text>
      <text x={W / 2} y={262} className="dg-m" textAnchor="middle">so rwxr-xr-- = chmod 754</text>
    </Frame>
  )
}

function ProcessSignals({ m }: D) {
  return (
    <TwoPanels m={m} w={690} h={230} label="kill versus kill -9">
      <g>
        <rect x={10} y={10} width={325} height={210} rx={14} className="dg-box dg-mint" />
        <text x={30} y={42} className="dg-t dg-b dg-mono dg-mint-t">kill 1234</text>
        <text x={30} y={62} className="dg-m">SIGTERM (15): "please stop"</text>
        {['save data', 'close connections', 'exit cleanly'].map((s, i) => (
          <g key={s}>
            <rect x={30} y={80 + i * 42} width={180} height={32} rx={8} className="dg-box" />
            <text x={46} y={101 + i * 42} className="dg-t">{i + 1}. {s}</text>
          </g>
        ))}
        <text x={224} y={143} className="dg-t dg-b dg-mint-t">try this</text>
        <text x={224} y={163} className="dg-t dg-b dg-mint-t">first</text>
      </g>
      <g>
        <rect x={355} y={10} width={325} height={210} rx={14} className="dg-box dg-red" />
        <text x={375} y={42} className="dg-t dg-b dg-mono dg-red-t">kill -9 1234</text>
        <text x={375} y={62} className="dg-m">SIGKILL (9): kernel stops it now</text>
        <rect x={375} y={80} width={180} height={32} rx={8} className="dg-box" />
        <text x={391} y={101} className="dg-t">gone instantly</text>
        <rect x={375} y={122} width={180} height={32} rx={8} className="dg-box dg-dashed" />
        <text x={391} y={143} className="dg-m dg-strike">no cleanup</text>
        <rect x={375} y={164} width={180} height={32} rx={8} className="dg-box dg-dashed" />
        <text x={391} y={185} className="dg-m dg-strike">unsaved data lost</text>
        <text x={569} y={143} className="dg-t dg-b dg-red-t">last</text>
        <text x={569} y={163} className="dg-t dg-b dg-red-t">resort</text>
      </g>
    </TwoPanels>
  )
}

function HealthCheck({ m }: D) {
  const cards = [
    { t: 'CPU load', c: 'uptime + nproc', v: 0.35, s: 'load 0.70 on 2 cores', k: 'mint' },
    { t: 'Memory', c: 'free -h', v: 0.62, s: '2.4Gi available', k: 'blue' },
    { t: 'Disk', c: 'df -h', v: 0.93, s: '93% used on /', k: 'red' },
    { t: 'Folder size', c: 'du -sh', v: 0.78, s: '/var/log = 3.1G', k: 'acc' },
  ]
  const pos = (i: number) => (m ? { x: 6 + (i % 2) * 176, y: 6 + Math.floor(i / 2) * 140 } : { x: 10 + i * 172, y: 10 })
  return (
    <Frame w={m ? 358 : 700} h={m ? 286 : 170} label="Four health checks">
      {cards.map((c, i) => {
        const { x, y } = pos(i)
        const h = m ? 130 : 150
        return (
          <g key={c.t}>
            <rect x={x} y={y} width={166} height={h} rx={14} className={`dg-box dg-${c.k}`} />
            <text x={x + 16} y={y + 30} className="dg-t dg-b">{c.t}</text>
            <text x={x + 16} y={y + 50} className={`dg-mono dg-small dg-${c.k}-t`}>{c.c}</text>
            <rect x={x + 16} y={y + (m ? 68 : 74)} width={134} height={10} rx={5} className="dg-track" />
            <rect x={x + 16} y={y + (m ? 68 : 74)} width={134 * c.v} height={10} rx={5} className={`dg-fill-${c.k}`} />
            <text x={x + 16} y={y + (m ? 108 : 114)} className="dg-m dg-small">{c.s}</text>
          </g>
        )
      })}
    </Frame>
  )
}

function EnvScope({ m }: D) {
  const panel = (x: number, title: string, sub: string, see: boolean) => (
    <g>
      <rect x={x} y={10} width={320} height={220} rx={14} className={`dg-box ${see ? 'dg-mint' : 'dg-red'}`} />
      <text x={x + 20} y={40} className="dg-t dg-b dg-mono">{title}</text>
      <text x={x + 20} y={60} className="dg-m">{sub}</text>
      <rect x={x + 20} y={76} width={130} height={56} rx={10} className="dg-box dg-acc" />
      <text x={x + 85} y={100} className="dg-t dg-b" textAnchor="middle">your shell</text>
      <text x={x + 85} y={120} className="dg-m dg-mono" textAnchor="middle">APP_ENV=dev</text>
      <line x1={x + 85} y1={132} x2={x + 85} y2={156} className="dg-line" markerEnd="url(#ah)" />
      <rect x={x + 20} y={160} width={280} height={54} rx={10} className="dg-box" />
      <text x={x + 36} y={182} className="dg-t">child: bash, cron script, app</text>
      <text x={x + 36} y={202} className={`dg-mono ${see ? 'dg-mint-t' : 'dg-red-t'}`}>{see ? 'echo $APP_ENV → dev' : 'echo $APP_ENV → (empty)'}</text>
    </g>
  )
  return (
    <TwoPanels m={m} w={680} h={240} label="Shell variables versus exported variables">
      {panel(10, 'APP_ENV=dev', 'shell variable', false)}
      {panel(350, 'export APP_ENV=dev', 'environment variable', true)}
    </TwoPanels>
  )
}

const cronF = [
  { t: '*/5', l: 'minute', r: '0-59', c: 'acc' },
  { t: '9-17', l: 'hour', r: '0-23', c: 'mint' },
  { t: '*', l: 'day of month', r: '1-31', c: 'blue' },
  { t: '*', l: 'month', r: '1-12', c: 'blue' },
  { t: '1-5', l: 'day of week', r: '0-7 (0 and 7 = Sunday)', c: 'mint' },
]

function CronFields({ m }: D) {
  if (m) {
    const y0 = 52
    const rh = 46
    const cy = y0 + cronF.length * rh
    return (
      <Frame w={360} h={cy + 124} label="The five cron time fields">
        <rect x={6} y={6} width={348} height={34} rx={8} className="dg-box" />
        <text x={180} y={28} className="dg-t dg-mono dg-small" textAnchor="middle">*/5 9-17 * * 1-5 /tmp/lab/health.sh</text>
        {cronF.map((f, i) => {
          const y = y0 + i * rh
          return (
            <g key={i}>
              <rect x={10} y={y} width={76} height={36} rx={8} className={`dg-box dg-${f.c}`} />
              <text x={48} y={y + 24} className="dg-t dg-b dg-mono" textAnchor="middle">{f.t}</text>
              <text x={100} y={y + 15} className={`dg-t dg-b dg-${f.c}-t`}>{f.l}</text>
              <text x={100} y={y + 32} className="dg-m dg-small">{f.r}</text>
            </g>
          )
        })}
        <rect x={10} y={cy} width={180} height={36} rx={8} className="dg-box" />
        <text x={100} y={cy + 23} className="dg-t dg-mono dg-small" textAnchor="middle">/tmp/lab/health.sh</text>
        <text x={204} y={cy + 23} className="dg-t dg-b">command</text>
        <text x={180} y={cy + 72} className="dg-t" textAnchor="middle">= every 5 minutes, 09:00 to 17:59,</text>
        <text x={180} y={cy + 94} className="dg-t" textAnchor="middle">Monday to Friday</text>
      </Frame>
    )
  }
  return (
    <Frame w={700} h={210} label="The five cron time fields">
      {cronF.map((x, i) => (
        <g key={i}>
          <rect x={10 + i * 92} y={20} width={80} height={52} rx={10} className={`dg-box dg-${x.c}`} />
          <text x={50 + i * 92} y={53} className="dg-t dg-b dg-mono dg-big" textAnchor="middle">{x.t}</text>
          <line x1={50 + i * 92} y1={78} x2={50 + i * 92} y2={100} className="dg-line dg-thin" />
          <text x={50 + i * 92} y={118} className={`dg-t dg-b dg-small dg-${x.c}-t`} textAnchor="middle">{x.l}</text>
          <text x={50 + i * 92} y={136} className="dg-m dg-small" textAnchor="middle">{i === 4 ? '0-7 (0,7 = Sun)' : x.r}</text>
        </g>
      ))}
      <rect x={474} y={20} width={216} height={52} rx={10} className="dg-box" />
      <text x={582} y={52} className="dg-t dg-mono" textAnchor="middle">/tmp/lab/health.sh</text>
      <text x={582} y={118} className="dg-t dg-b dg-small" textAnchor="middle">command (full path)</text>
      <text x={350} y={186} className="dg-t" textAnchor="middle">= every 5 minutes, 09:00 to 17:59, Monday to Friday</text>
    </Frame>
  )
}

const map: Record<DiagramId, (p: D) => ReactNode> = {
  'kernel-layers': KernelLayers,
  'fs-tree': FsTree,
  'command-anatomy': Anatomy,
  'ls-columns': LsColumns,
  redirect: Redirect,
  'pipe-flow': PipeFlow,
  'grep-vs-find': GrepVsFind,
  'permission-bits': PermissionBits,
  'process-signals': ProcessSignals,
  'health-check': HealthCheck,
  'env-scope': EnvScope,
  'cron-fields': CronFields,
}

export default function Diagram({ id, caption }: { id: DiagramId; caption?: string }) {
  const m = useNarrow()
  const Draw = map[id]
  return (
    <figure className="figure">
      <div className="figure-inner">
        <Draw m={m} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
