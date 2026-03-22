import type { GameDeadline, Task } from '../types/task'

function partsFromDeadline(d: GameDeadline | null): string[] {
  if (!d) return []
  const parts: string[] = []
  if (d.year != null && Number.isFinite(d.year)) parts.push(`第 ${d.year} 年`)
  if (d.season) parts.push(d.season)
  if (d.day != null && Number.isFinite(d.day)) parts.push(`第 ${d.day} 日`)
  return parts
}

/** 列表与详情中展示的截止文案 */
export function formatDeadlineDisplay(task: Task): { main: string; sub?: string } {
  const dateParts = partsFromDeadline(task.deadline)
  const note = task.deadlineNote?.trim()

  if (dateParts.length && note) {
    return { main: dateParts.join(' '), sub: note }
  }
  if (dateParts.length) {
    return { main: dateParts.join(' ') }
  }
  if (note) {
    return { main: note }
  }
  return { main: '未设定' }
}
