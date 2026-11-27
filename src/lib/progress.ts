import { useCallback, useSyncExternalStore } from 'react'

const KEY = 'lfb-progress-v1'

export interface Progress {
  done: Record<number, boolean>
  quiz: Record<string, boolean>
  visited: Record<number, boolean>
}

const empty: Progress = { done: {}, quiz: {}, visited: {} }
let cache: Progress | null = null
const listeners = new Set<() => void>()

function read(): Progress {
  if (cache) return cache
  try {
    cache = { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    cache = { ...empty }
  }
  return cache!
}

function write(next: Progress) {
  cache = next
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => empty)

  const setQuiz = useCallback((key: string, ok: boolean) => {
    const p = read()
    if (p.quiz[key] === ok) return
    write({ ...p, quiz: { ...p.quiz, [key]: ok } })
  }, [])

  const setDone = useCallback((lab: number, done: boolean) => {
    const p = read()
    write({ ...p, done: { ...p.done, [lab]: done } })
  }, [])

  const visit = useCallback((lab: number) => {
    const p = read()
    if (p.visited[lab]) return
    write({ ...p, visited: { ...p.visited, [lab]: true } })
  }, [])

  const reset = useCallback(() => write({ done: {}, quiz: {}, visited: {} }), [])

  return { progress, setQuiz, setDone, visit, reset }
}
