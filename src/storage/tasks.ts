import type { Task } from '../types/task'

const STORAGE_KEY = 'stardew-task-tracker-data'
export const STORAGE_VERSION = 1

interface PersistedShape {
  version: number
  tasks: Task[]
}

function isTask(x: unknown): x is Task {
  if (typeof x !== 'object' || x === null) return false
  const o = x as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.title === 'string' &&
    typeof o.completed === 'boolean' &&
    typeof o.createdAt === 'string' &&
    typeof o.updatedAt === 'string' &&
    (o.deadline === null || typeof o.deadline === 'object')
  )
}

function migrate(raw: unknown): Task[] {
  if (typeof raw !== 'object' || raw === null) return []
  const o = raw as PersistedShape
  if (o.version === STORAGE_VERSION && Array.isArray(o.tasks)) {
    return o.tasks.filter(isTask)
  }
  if (Array.isArray(o.tasks)) {
    return o.tasks.filter(isTask)
  }
  if (Array.isArray(raw)) {
    return raw.filter(isTask)
  }
  return []
}

export function loadTasks(): Task[] {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (!s) return []
    const parsed = JSON.parse(s) as unknown
    return migrate(parsed)
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  const payload: PersistedShape = {
    version: STORAGE_VERSION,
    tasks,
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}
