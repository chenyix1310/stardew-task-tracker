export type Season = '春' | '夏' | '秋' | '冬'

export const SEASONS: Season[] = ['春', '夏', '秋', '冬']

export interface GameDeadline {
  year?: number
  season?: Season
  day?: number
}

export interface Task {
  id: string
  title: string
  reward?: string
  deadline: GameDeadline | null
  deadlineNote?: string
  completed: boolean
  createdAt: string
  updatedAt: string
}
