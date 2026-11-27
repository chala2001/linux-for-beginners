export type DiagramId =
  | 'kernel-layers'
  | 'fs-tree'
  | 'command-anatomy'
  | 'ls-columns'
  | 'redirect'
  | 'pipe-flow'
  | 'grep-vs-find'
  | 'permission-bits'
  | 'process-signals'
  | 'health-check'
  | 'env-scope'
  | 'cron-fields'

export interface CodeLine {
  cmd: string
  note?: string
}

export interface Flag {
  flag: string
  meaning: string
}

export type Block =
  | { kind: 'text'; body: string }
  | { kind: 'code'; title?: string; lines: CodeLine[] }
  | { kind: 'output'; title?: string; command?: string; body: string }
  | { kind: 'flags'; command: string; flags: Flag[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'tip'; title?: string; body: string }
  | { kind: 'warn'; title?: string; body: string }
  | { kind: 'diagram'; id: DiagramId; caption?: string }
  | { kind: 'steps'; items: string[] }

export interface Section {
  id: string
  title: string
  blocks: Block[]
}

export type Question =
  | {
      type: 'mcq'
      q: string
      options: string[]
      answer: number
      why: string
    }
  | {
      type: 'command'
      q: string
      accept: string[]
      hint?: string
      why?: string
    }
  | {
      type: 'text'
      q: string
      accept: string[]
      placeholder?: string
      why?: string
    }

export interface Lab {
  id: number
  slug: string
  title: string
  tagline: string
  minutes: number
  keyCommands: string[]
  goals: string[]
  theory: Section
  sections: Section[]
  setup?: CodeLine[]
  mission?: {
    title: string
    brief: string
    steps: CodeLine[]
    done: string
  }
  quiz: Question[]
}
