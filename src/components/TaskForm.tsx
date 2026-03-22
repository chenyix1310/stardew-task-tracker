import { useEffect, useState, type FormEvent } from 'react'
import type { GameDeadline, Season, Task } from '../types/task'
import { SEASONS } from '../types/task'

function parseOptionalInt(raw: string): number | undefined {
  const t = raw.trim()
  if (t === '') return undefined
  const n = Number(t)
  return Number.isFinite(n) ? n : undefined
}

function buildDeadline(
  yearStr: string,
  season: Season | '',
  dayStr: string,
): GameDeadline | null {
  const year = parseOptionalInt(yearStr)
  const dayRaw = parseOptionalInt(dayStr)
  const day =
    dayRaw !== undefined ? Math.min(28, Math.max(1, Math.round(dayRaw))) : undefined
  const s = season || undefined
  if (year === undefined && !s && day === undefined) return null
  const o: GameDeadline = {}
  if (year !== undefined) o.year = year
  if (s) o.season = s
  if (day !== undefined) o.day = day
  return o
}

type Props = {
  editingTask: Task | null
  onSave: (payload: {
    title: string
    reward?: string
    deadline: GameDeadline | null
    deadlineNote?: string
    completed: boolean
  }) => void
  onCancelEdit: () => void
}

export function TaskForm({ editingTask, onSave, onCancelEdit }: Props) {
  const [title, setTitle] = useState('')
  const [reward, setReward] = useState('')
  const [yearStr, setYearStr] = useState('')
  const [season, setSeason] = useState<Season | ''>('')
  const [dayStr, setDayStr] = useState('')
  const [deadlineNote, setDeadlineNote] = useState('')

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setReward(editingTask.reward ?? '')
      const d = editingTask.deadline
      setYearStr(d?.year != null ? String(d.year) : '')
      setSeason(d?.season ?? '')
      setDayStr(d?.day != null ? String(d.day) : '')
      setDeadlineNote(editingTask.deadlineNote ?? '')
    } else {
      setTitle('')
      setReward('')
      setYearStr('')
      setSeason('')
      setDayStr('')
      setDeadlineNote('')
    }
  }, [editingTask])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    const deadline = buildDeadline(yearStr, season, dayStr)
    const note = deadlineNote.trim()
    onSave({
      title: t,
      reward: reward.trim() || undefined,
      deadline,
      deadlineNote: note || undefined,
      completed: editingTask?.completed ?? false,
    })
    if (!editingTask) {
      setTitle('')
      setReward('')
      setYearStr('')
      setSeason('')
      setDayStr('')
      setDeadlineNote('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <h2 className="mb-4 text-lg font-semibold text-stone-800">
        {editingTask ? '编辑任务' : '新建任务'}
      </h2>
      <div className="flex flex-col gap-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-stone-600">任务名称</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：社区中心鱼缸包"
            required
            className="min-h-11 w-full rounded-xl border border-stone-300 px-3 py-2 text-base outline-none ring-emerald-700/30 focus:border-emerald-600 focus:ring-2"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-stone-600">奖励（可选）</span>
          <input
            type="text"
            value={reward}
            onChange={(e) => setReward(e.target.value)}
            placeholder="例如：300g、配方、友谊……"
            className="min-h-11 w-full rounded-xl border border-stone-300 px-3 py-2 text-base outline-none ring-emerald-700/30 focus:border-emerald-600 focus:ring-2"
          />
        </label>
        <fieldset className="rounded-xl border border-stone-200 p-3">
          <legend className="px-1 text-sm font-medium text-stone-600">游戏内截止（可选）</legend>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-xs text-stone-500">年</span>
              <input
                inputMode="numeric"
                type="text"
                value={yearStr}
                onChange={(e) => setYearStr(e.target.value)}
                placeholder="如 1"
                className="min-h-11 w-full rounded-lg border border-stone-300 px-3 py-2 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-700/30"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-stone-500">季</span>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as Season | '')}
                className="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-700/30"
              >
                <option value="">未选</option>
                {SEASONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-stone-500">日（1–28）</span>
              <input
                inputMode="numeric"
                type="text"
                value={dayStr}
                onChange={(e) => setDayStr(e.target.value)}
                placeholder="如 15"
                className="min-h-11 w-full rounded-lg border border-stone-300 px-3 py-2 text-base outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-700/30"
              />
            </label>
          </div>
        </fieldset>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-stone-600">截止备注（可选）</span>
          <textarea
            value={deadlineNote}
            onChange={(e) => setDeadlineNote(e.target.value)}
            placeholder="例如：皮埃尔关门前的周三"
            rows={2}
            className="w-full resize-y rounded-xl border border-stone-300 px-3 py-2 text-base outline-none ring-emerald-700/30 focus:border-emerald-600 focus:ring-2"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="submit"
          className="min-h-11 min-w-[120px] rounded-xl bg-emerald-700 px-4 font-medium text-white hover:bg-emerald-800 active:scale-[0.99]"
        >
          {editingTask ? '保存修改' : '添加任务'}
        </button>
        {editingTask ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="min-h-11 rounded-xl border border-stone-300 bg-white px-4 font-medium text-stone-700 hover:bg-stone-50"
          >
            取消编辑
          </button>
        ) : null}
      </div>
    </form>
  )
}
