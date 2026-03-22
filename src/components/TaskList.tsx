import type { Task } from '../types/task'
import { formatDeadlineDisplay } from '../utils/deadline'

export type Filter = 'all' | 'active' | 'completed'

type Props = {
  tasks: Task[]
  filter: Filter
  onFilterChange: (f: Filter) => void
  onToggleComplete: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

const filterLabels: Record<Filter, string> = {
  all: '全部',
  active: '进行中',
  completed: '已完成',
}

export function TaskList({
  tasks,
  filter,
  onFilterChange,
  onToggleComplete,
  onEdit,
  onDelete,
}: Props) {
  const filtered =
    filter === 'all'
      ? tasks
      : filter === 'active'
        ? tasks.filter((t) => !t.completed)
        : tasks.filter((t) => t.completed)

  const emptyAll = tasks.length === 0
  const emptyFiltered = !emptyAll && filtered.length === 0

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-stone-800">任务列表</h2>
        <div
          className="flex flex-wrap gap-1 rounded-xl bg-stone-100 p-1"
          role="tablist"
          aria-label="筛选"
        >
          {(Object.keys(filterLabels) as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => onFilterChange(f)}
              className={`min-h-10 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {emptyAll ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50/80 px-4 py-10 text-center text-stone-600">
          <p className="text-base">还没有任务</p>
          <p className="mt-2 text-sm text-stone-500">在上方填写并添加，随时记录碎片化进度。</p>
        </div>
      ) : emptyFiltered ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50/80 px-4 py-8 text-center text-stone-600">
          当前筛选下没有任务，试试切换「全部」或其他标签。
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((task) => {
            const { main, sub } = formatDeadlineDisplay(task)
            return (
              <li
                key={task.id}
                className={`rounded-xl border p-4 transition-colors ${
                  task.completed
                    ? 'border-stone-200 bg-stone-50/90'
                    : 'border-emerald-200/60 bg-emerald-50/30'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-base font-semibold ${
                          task.completed ? 'text-stone-500 line-through' : 'text-stone-900'
                        }`}
                      >
                        {task.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                          task.completed
                            ? 'bg-stone-200 text-stone-700'
                            : 'bg-emerald-200/80 text-emerald-900'
                        }`}
                      >
                        {task.completed ? '已完成' : '进行中'}
                      </span>
                    </div>
                    {task.reward ? (
                      <p className="mt-2 text-sm text-stone-600">
                        <span className="font-medium text-stone-500">奖励：</span>
                        {task.reward}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm text-stone-600">
                      <span className="font-medium text-stone-500">截止：</span>
                      <span className={task.completed ? 'text-stone-500' : ''}>{main}</span>
                    </p>
                    {sub ? (
                      <p className="mt-1 text-sm text-stone-500">{sub}</p>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(task.id)}
                      className={`min-h-10 rounded-lg px-3 text-sm font-medium ${
                        task.completed
                          ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                          : 'border border-emerald-600 bg-emerald-700 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {task.completed ? '标为未完成' : '标记完成'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(task.id)}
                      className="min-h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-medium text-stone-800 hover:bg-stone-50"
                    >
                      编辑
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('确定删除这条任务？')) onDelete(task.id)
                      }}
                      className="min-h-10 rounded-lg border border-red-200 bg-white px-3 text-sm font-medium text-red-700 hover:bg-red-50"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
