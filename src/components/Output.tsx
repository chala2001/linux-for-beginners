import { Shell } from './Shell'

export default function Output({ body, command, title }: { body: string; command?: string; title?: string }) {
  return (
    <div className="out">
      <div className="out-label">{title ?? 'Expected output'}</div>
      {command && (
        <div className="out-cmd">
          <span className="prompt">$</span> <Shell cmd={command} />
        </div>
      )}
      <pre>{body}</pre>
    </div>
  )
}
