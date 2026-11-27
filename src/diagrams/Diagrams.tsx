import type { ReactNode } from 'react'
import type { DiagramId } from '../data/types'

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

function KernelLayers() {
  const layers = [
    { y: 10, t: 'You', s: 'type a command', c: 'acc', w: 220 },
    { y: 78, t: 'Shell (bash)', s: 'reads your command, finds the program', c: 'mint', w: 340 },
    { y: 146, t: 'Programs', s: 'ls · grep · nginx · docker · java', c: 'blue', w: 460 },
    { y: 214, t: 'Kernel', s: 'processes · memory · files · network · devices', c: 'acc', w: 580 },
    { y: 282, t: 'Hardware', s: 'CPU · RAM · disk · network card', c: 'muted', w: 700 },
  ]
  return (
    <Frame w={720} h={346} label="Layers from user to hardware">
      {layers.map((l, i) => (
        <g key={l.t}>
          <rect x={(720 - l.w) / 2} y={l.y} width={l.w} height={52} rx={12} className={`dg-box dg-${l.c}`} />
          <text x={360} y={l.y + 23} className="dg-t dg-b" textAnchor="middle">{l.t}</text>
          <text x={360} y={l.y + 41} className="dg-m" textAnchor="middle">{l.s}</text>
          {i < layers.length - 1 && <line x1={360 + l.w / 2 - 20} y1={l.y + 52} x2={360 + l.w / 2 - 20} y2={l.y + 68} className="dg-line" markerEnd="url(#ah)" />}
        </g>
      ))}
      <text x={600} y={205} className="dg-m dg-mono" textAnchor="middle">system calls</text>
    </Frame>
  )
}

function FsTree() {
  const kids = [
    { x: 20, n: '/etc', s: 'configs', c: 'acc' },
    { x: 108, n: '/var', s: 'log · lib', c: 'mint' },
    { x: 196, n: '/home', s: 'users', c: '' },
    { x: 284, n: '/root', s: 'root home', c: '' },
    { x: 372, n: '/tmp', s: 'practise', c: 'blue' },
    { x: 460, n: '/mnt', s: 'disks', c: '' },
    { x: 548, n: '/opt', s: 'apps', c: '' },
    { x: 636, n: '/proc', s: 'live info', c: '' },
  ]
  return (
    <Frame w={720} h={300} label="Linux filesystem tree">
      <rect x={320} y={10} width={80} height={44} rx={10} className="dg-box dg-acc" />
      <text x={360} y={38} className="dg-t dg-b dg-mono" textAnchor="middle">/</text>
      <line x1={360} y1={54} x2={360} y2={80} className="dg-line" />
      <line x1={60} y1={80} x2={676} y2={80} className="dg-line" />
      {kids.map((k) => (
        <g key={k.n}>
          <line x1={k.x + 40} y1={80} x2={k.x + 40} y2={98} className="dg-line" />
          <rect x={k.x} y={98} width={80} height={52} rx={10} className={`dg-box ${k.c ? `dg-${k.c}` : ''}`} />
          <text x={k.x + 40} y={121} className="dg-t dg-b dg-mono" textAnchor="middle">{k.n}</text>
          <text x={k.x + 40} y={139} className="dg-m" textAnchor="middle">{k.s}</text>
        </g>
      ))}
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

function Anatomy() {
  const parts = [
    { x: 40, w: 70, t: 'grep', l: 'command', s: 'what to run', c: 'acc' },
    { x: 130, w: 120, t: '-i -n', l: 'flags', s: 'how to run it', c: 'mint' },
    { x: 270, w: 110, t: '"error"', l: 'argument', s: 'what to look for', c: 'blue' },
    { x: 400, w: 110, t: 'app.log', l: 'argument', s: 'where to look', c: 'blue' },
  ]
  return (
    <Frame w={560} h={200} label="Parts of a command">
      {parts.map((p) => (
        <g key={p.t}>
          <rect x={p.x} y={30} width={p.w} height={50} rx={10} className={`dg-box dg-${p.c}`} />
          <text x={p.x + p.w / 2} y={61} className="dg-t dg-b dg-mono" textAnchor="middle">{p.t}</text>
          <line x1={p.x + p.w / 2} y1={86} x2={p.x + p.w / 2} y2={116} className="dg-line" markerEnd="url(#ah)" />
          <text x={p.x + p.w / 2} y={140} className={`dg-t dg-b dg-${p.c}-t`} textAnchor="middle">{p.l}</text>
          <text x={p.x + p.w / 2} y={160} className="dg-m" textAnchor="middle">{p.s}</text>
        </g>
      ))}
    </Frame>
  )
}

function LsColumns() {
  const cols = [
    { x: 20, w: 18, t: '-', l: 'type', c: 'acc' },
    { x: 40, w: 108, t: 'rw-r--r--', l: 'permissions', c: 'mint' },
    { x: 156, w: 18, t: '1', l: 'links', c: '' },
    { x: 182, w: 48, t: 'root', l: 'owner', c: 'blue' },
    { x: 238, w: 48, t: 'root', l: 'group', c: 'blue' },
    { x: 294, w: 42, t: '12K', l: 'size', c: 'acc' },
    { x: 344, w: 138, t: 'Nov 27 10:02', l: 'last changed', c: '' },
    { x: 490, w: 96, t: 'dpkg.log', l: 'name', c: 'mint' },
  ]
  return (
    <Frame w={610} h={150} label="Columns of ls -l output">
      <rect x={10} y={20} width={590} height={44} rx={10} className="dg-box" />
      {cols.map((c, i) => (
        <g key={i}>
          <text x={c.x + c.w / 2} y={48} className={`dg-t dg-mono ${c.c ? `dg-${c.c}-t` : ''}`} textAnchor="middle">{c.t}</text>
          <line x1={c.x + c.w / 2} y1={70} x2={c.x + c.w / 2} y2={i % 2 ? 112 : 88} className="dg-line dg-thin" />
          <text x={c.x + c.w / 2} y={i % 2 ? 128 : 104} className="dg-m" textAnchor="middle">{c.l}</text>
        </g>
      ))}
    </Frame>
  )
}

function Redirect() {
  return (
    <Frame w={640} h={230} label="Overwrite versus append">
      <text x={20} y={34} className="dg-t dg-b dg-mono">echo "world" <tspan className="dg-red-t">&gt;</tspan> notes.txt</text>
      <rect x={20} y={50} width={160} height={70} rx={10} className="dg-box" />
      <text x={36} y={78} className="dg-m dg-mono dg-strike">hello</text>
      <line x1={190} y1={85} x2={250} y2={85} className="dg-line" markerEnd="url(#ah)" />
      <rect x={260} y={50} width={160} height={70} rx={10} className="dg-box dg-red" />
      <text x={276} y={78} className="dg-t dg-mono">world</text>
      <text x={440} y={80} className="dg-t dg-b dg-red-t">&gt;  overwrites</text>
      <text x={440} y={100} className="dg-m">old content is gone</text>

      <text x={20} y={150} className="dg-t dg-b dg-mono">echo "world" <tspan className="dg-mint-t">&gt;&gt;</tspan> notes.txt</text>
      <rect x={20} y={164} width={160} height={58} rx={10} className="dg-box" />
      <text x={36} y={190} className="dg-t dg-mono">hello</text>
      <line x1={190} y1={193} x2={250} y2={193} className="dg-line" markerEnd="url(#ah)" />
      <rect x={260} y={164} width={160} height={58} rx={10} className="dg-box dg-mint" />
      <text x={276} y={186} className="dg-t dg-mono">hello</text>
      <text x={276} y={208} className="dg-t dg-mono dg-mint-t">world</text>
      <text x={440} y={190} className="dg-t dg-b dg-mint-t">&gt;&gt;  appends</text>
      <text x={440} y={210} className="dg-m">adds to the end</text>
    </Frame>
  )
}

function PipeFlow() {
  const boxes = [
    { x: 20, t: 'cat app.log', s: '5 lines' },
    { x: 250, t: 'grep -i error', s: 'keeps 2 lines' },
    { x: 480, t: 'wc -l', s: 'counts them' },
  ]
  return (
    <Frame w={680} h={170} label="Pipes send output to the next command">
      {boxes.map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y={30} width={180} height={64} rx={12} className={`dg-box ${i === 1 ? 'dg-mint' : i === 2 ? 'dg-acc' : 'dg-blue'}`} />
          <text x={b.x + 90} y={58} className="dg-t dg-b dg-mono" textAnchor="middle">{b.t}</text>
          <text x={b.x + 90} y={78} className="dg-m" textAnchor="middle">{b.s}</text>
          {i < 2 && (
            <g>
              <line x1={b.x + 186} y1={62} x2={b.x + 244} y2={62} className="dg-line" markerEnd="url(#ah)" />
              <text x={b.x + 215} y={52} className="dg-t dg-b dg-acc-t dg-mono" textAnchor="middle">|</text>
            </g>
          )}
        </g>
      ))}
      <text x={570} y={130} className="dg-t dg-b dg-mono dg-acc-t" textAnchor="middle">2</text>
      <text x={340} y={150} className="dg-m" textAnchor="middle">output of the left side becomes input of the right side</text>
    </Frame>
  )
}

function GrepVsFind() {
  return (
    <Frame w={680} h={240} label="grep searches inside files, find searches file names">
      <rect x={10} y={10} width={320} height={220} rx={14} className="dg-box dg-mint" />
      <text x={30} y={40} className="dg-t dg-b dg-mint-t">grep: looks INSIDE files</text>
      <rect x={30} y={56} width={280} height={150} rx={8} className="dg-box" />
      {['INFO app started', 'ERROR db timeout', 'WARN slow query', 'error disk full', 'INFO request ok'].map((l, i) => (
        <g key={l}>
          {(i === 1 || i === 3) && <rect x={40} y={68 + i * 26} width={260} height={22} rx={4} className="dg-hl" />}
          <text x={50} y={84 + i * 26} className={`dg-mono ${i === 1 || i === 3 ? 'dg-t' : 'dg-m'}`}>{l}</text>
        </g>
      ))}
      <rect x={350} y={10} width={320} height={220} rx={14} className="dg-box dg-acc" />
      <text x={370} y={40} className="dg-t dg-b dg-acc-t">find: looks at NAMES</text>
      {[
        { d: 0, n: '/tmp/lab/', m: false },
        { d: 1, n: 'logs/', m: false },
        { d: 2, n: 'app.log', m: true },
        { d: 2, n: 'app2.log', m: true },
        { d: 1, n: 'notes.txt', m: false },
        { d: 1, n: 'hello.sh', m: false },
      ].map((f, i) => (
        <g key={i}>
          {f.m && <rect x={372 + f.d * 22} y={62 + i * 26} width={110} height={22} rx={4} className="dg-hl dg-hl-acc" />}
          <text x={380 + f.d * 22} y={78 + i * 26} className={`dg-mono ${f.m ? 'dg-t' : 'dg-m'}`}>{f.d ? '└ ' : ''}{f.n}</text>
        </g>
      ))}
      <text x={510} y={218} className="dg-m dg-mono" textAnchor="middle">-name "*.log"</text>
    </Frame>
  )
}

function PermissionBits() {
  const groups = [
    { x: 90, bits: 'rwx', who: 'user (owner)', sum: '4+2+1', n: '7', c: 'acc' },
    { x: 290, bits: 'r-x', who: 'group', sum: '4+0+1', n: '5', c: 'mint' },
    { x: 490, bits: 'r--', who: 'others', sum: '4+0+0', n: '4', c: 'blue' },
  ]
  return (
    <Frame w={700} h={270} label="Permission bits to numbers">
      <rect x={20} y={30} width={50} height={56} rx={10} className="dg-box" />
      <text x={45} y={65} className="dg-t dg-b dg-mono" textAnchor="middle">-</text>
      <text x={45} y={108} className="dg-m" textAnchor="middle">type</text>
      {groups.map((g) => (
        <g key={g.who}>
          <rect x={g.x} y={30} width={180} height={56} rx={10} className={`dg-box dg-${g.c}`} />
          {g.bits.split('').map((b, i) => (
            <text key={i} x={g.x + 30 + i * 60} y={66} className={`dg-t dg-b dg-mono dg-big ${b === '-' ? 'dg-dim' : ''}`} textAnchor="middle">{b}</text>
          ))}
          <text x={g.x + 90} y={108} className={`dg-t dg-b dg-${g.c}-t`} textAnchor="middle">{g.who}</text>
          <text x={g.x + 90} y={136} className="dg-m dg-mono" textAnchor="middle">{g.sum}</text>
          <line x1={g.x + 90} y1={144} x2={g.x + 90} y2={164} className="dg-line" markerEnd="url(#ah)" />
          <text x={g.x + 90} y={196} className={`dg-t dg-b dg-mono dg-huge dg-${g.c}-t`} textAnchor="middle">{g.n}</text>
        </g>
      ))}
      <text x={350} y={240} className="dg-t dg-mono" textAnchor="middle">r = 4   w = 2   x = 1   - = 0</text>
      <text x={350} y={262} className="dg-m" textAnchor="middle">so rwxr-xr-- = chmod 754</text>
    </Frame>
  )
}

function ProcessSignals() {
  return (
    <Frame w={680} h={230} label="kill versus kill -9">
      <rect x={10} y={10} width={325} height={210} rx={14} className="dg-box dg-mint" />
      <text x={30} y={42} className="dg-t dg-b dg-mono dg-mint-t">kill 1234</text>
      <text x={30} y={62} className="dg-m">SIGTERM (15): "please stop"</text>
      {['save data', 'close connections', 'exit cleanly'].map((s, i) => (
        <g key={s}>
          <rect x={30} y={80 + i * 42} width={180} height={32} rx={8} className="dg-box" />
          <text x={46} y={101 + i * 42} className="dg-t">{i + 1}. {s}</text>
        </g>
      ))}
      <text x={226} y={168} className="dg-t dg-b dg-mint-t">try this first</text>

      <rect x={345} y={10} width={325} height={210} rx={14} className="dg-box dg-red" />
      <text x={365} y={42} className="dg-t dg-b dg-mono dg-red-t">kill -9 1234</text>
      <text x={365} y={62} className="dg-m">SIGKILL (9): kernel stops it now</text>
      <rect x={365} y={80} width={180} height={32} rx={8} className="dg-box" />
      <text x={381} y={101} className="dg-t">gone instantly</text>
      <rect x={365} y={122} width={180} height={32} rx={8} className="dg-box dg-dashed" />
      <text x={381} y={143} className="dg-m dg-strike">no cleanup</text>
      <rect x={365} y={164} width={180} height={32} rx={8} className="dg-box dg-dashed" />
      <text x={381} y={185} className="dg-m dg-strike">unsaved data lost</text>
      <text x={560} y={140} className="dg-t dg-b dg-red-t">last resort</text>
    </Frame>
  )
}

function HealthCheck() {
  const cards = [
    { t: 'CPU load', c: 'uptime + nproc', v: 0.35, s: 'load 0.70 on 2 cores', k: 'mint' },
    { t: 'Memory', c: 'free -h', v: 0.62, s: '2.4Gi available', k: 'blue' },
    { t: 'Disk', c: 'df -h', v: 0.93, s: '93% used on /', k: 'red' },
    { t: 'Folder size', c: 'du -sh', v: 0.78, s: '/var/log = 3.1G', k: 'acc' },
  ]
  return (
    <Frame w={700} h={170} label="Four health checks">
      {cards.map((c, i) => (
        <g key={c.t}>
          <rect x={10 + i * 172} y={10} width={160} height={150} rx={14} className={`dg-box dg-${c.k}`} />
          <text x={26 + i * 172} y={40} className="dg-t dg-b">{c.t}</text>
          <text x={26 + i * 172} y={60} className={`dg-mono dg-small dg-${c.k}-t`}>{c.c}</text>
          <rect x={26 + i * 172} y={84} width={128} height={10} rx={5} className="dg-track" />
          <rect x={26 + i * 172} y={84} width={128 * c.v} height={10} rx={5} className={`dg-fill dg-fill-${c.k}`} />
          <text x={26 + i * 172} y={124} className="dg-m dg-small">{c.s}</text>
        </g>
      ))}
    </Frame>
  )
}

function EnvScope() {
  return (
    <Frame w={680} h={240} label="Shell variables versus exported variables">
      {[
        { x: 10, title: 'APP_ENV=dev', sub: 'shell variable', see: false },
        { x: 350, title: 'export APP_ENV=dev', sub: 'environment variable', see: true },
      ].map((s) => (
        <g key={s.title}>
          <rect x={s.x} y={10} width={320} height={220} rx={14} className={`dg-box ${s.see ? 'dg-mint' : 'dg-red'}`} />
          <text x={s.x + 20} y={40} className="dg-t dg-b dg-mono">{s.title}</text>
          <text x={s.x + 20} y={60} className="dg-m">{s.sub}</text>
          <rect x={s.x + 20} y={76} width={130} height={56} rx={10} className="dg-box dg-acc" />
          <text x={s.x + 85} y={100} className="dg-t dg-b" textAnchor="middle">your shell</text>
          <text x={s.x + 85} y={120} className="dg-m dg-mono" textAnchor="middle">APP_ENV=dev</text>
          <line x1={s.x + 85} y1={132} x2={s.x + 85} y2={156} className="dg-line" markerEnd="url(#ah)" />
          <rect x={s.x + 20} y={160} width={280} height={54} rx={10} className="dg-box" />
          <text x={s.x + 36} y={182} className="dg-t">child: bash, cron script, app</text>
          <text x={s.x + 36} y={202} className={`dg-mono ${s.see ? 'dg-mint-t' : 'dg-red-t'}`}>
            {s.see ? 'echo $APP_ENV → dev' : 'echo $APP_ENV → (empty)'}
          </text>
        </g>
      ))}
    </Frame>
  )
}

function CronFields() {
  const f = [
    { t: '*/5', l: 'minute', r: '0-59', c: 'acc' },
    { t: '9-17', l: 'hour', r: '0-23', c: 'mint' },
    { t: '*', l: 'day of month', r: '1-31', c: 'blue' },
    { t: '*', l: 'month', r: '1-12', c: 'blue' },
    { t: '1-5', l: 'day of week', r: '0-7 (0,7 = Sun)', c: 'mint' },
  ]
  return (
    <Frame w={700} h={210} label="The five cron time fields">
      {f.map((x, i) => (
        <g key={i}>
          <rect x={10 + i * 92} y={20} width={80} height={52} rx={10} className={`dg-box dg-${x.c}`} />
          <text x={50 + i * 92} y={53} className="dg-t dg-b dg-mono dg-big" textAnchor="middle">{x.t}</text>
          <line x1={50 + i * 92} y1={78} x2={50 + i * 92} y2={100} className="dg-line dg-thin" />
          <text x={50 + i * 92} y={118} className={`dg-t dg-b dg-small dg-${x.c}-t`} textAnchor="middle">{x.l}</text>
          <text x={50 + i * 92} y={136} className="dg-m dg-small" textAnchor="middle">{x.r}</text>
        </g>
      ))}
      <rect x={474} y={20} width={216} height={52} rx={10} className="dg-box" />
      <text x={582} y={52} className="dg-t dg-mono" textAnchor="middle">/tmp/lab/health.sh</text>
      <text x={582} y={118} className="dg-t dg-b dg-small" textAnchor="middle">command (full path)</text>
      <text x={350} y={186} className="dg-t" textAnchor="middle">= every 5 minutes, 09:00 to 17:59, Monday to Friday</text>
    </Frame>
  )
}

const map: Record<DiagramId, () => ReactNode> = {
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
  const D = map[id]
  return (
    <figure className="figure">
      <div className="figure-inner">
        <D />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
