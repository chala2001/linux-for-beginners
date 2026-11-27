import { useState } from 'react'
import { Check, Copy } from './Icons'

export default function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement('textarea')
      t.value = text
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setDone(true)
    setTimeout(() => setDone(false), 1400)
  }
  return (
    <button className={`copy ${done ? 'is-done' : ''}`} onClick={copy} aria-label={label}>
      {done ? <Check width={15} height={15} /> : <Copy width={15} height={15} />}
      <span>{done ? 'Copied' : label}</span>
    </button>
  )
}
