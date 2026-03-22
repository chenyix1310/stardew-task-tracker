import { useCallback, useMemo, useState } from 'react'
import type { Task } from './types/task'
import { TaskForm } from './components/TaskForm'
import { TaskList, type Filter } from './components/TaskList'
import { loadTasks, saveTasks } from './storage/tasks'
import { sortTasks } from './utils/sortTasks'

function nowIso() {
  return new Date().toISOString()
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => sortTasks(loadTasks()))
  const [filter, setFilter] = useState<Filter>('all')
  const [editingId, setEditingId] = useState<string | null>(null)

  const persist = useCallback((next: Task[]) => {
    const sorted = sortTasks(next)
    setTasks(sorted)
    saveTasks(sorted)
  }, [])

  const editingTask = useMemo(
    () => (editingId ? tasks.find((t) => t.id === editingId) ?? null : null),
    [editingId, tasks],
  )

  function handleSave(payload: {
    title: string
    reward?: string
    deadline: Task['deadline']
    deadlineNote?: string
    completed: boolean
  }) {
    const ts = nowIso()
    if (editingId) {
      persist(
        tasks.map((t) =>
          t.id === editingId
            ? {
                ...t,
                ...payload,
                updatedAt: ts,
              }
            : t,
        ),
      )
      setEditingId(null)
      return
    }
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: payload.title,
      reward: payload.reward,
      deadline: payload.deadline,
      deadlineNote: payload.deadlineNote,
      completed: payload.completed,
      createdAt: ts,
      updatedAt: ts,
    }
    persist([...tasks, newTask])
  }

  function handleToggleComplete(id: string) {
    const ts = nowIso()
    persist(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed, updatedAt: ts } : t,
      ),
    )
  }

  function handleDelete(id: string) {
    persist(tasks.filter((t) => t.id !== id))
    if (editingId === id) setEditingId(null)
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-6 sm:py-10">
      <header className="mb-8 text-center sm:text-left">
        <h1 className="text-2xl font-bold tracking-tight text-emerald-900 sm:text-3xl">
          星露谷任务追踪
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
          碎片化游玩时记下要做什么、奖励与截止，数据保存在本机浏览器。
        </p>
      </header>

      <div className="flex flex-col gap-8">
        <TaskForm
          editingTask={editingTask}
          onSave={handleSave}
          onCancelEdit={() => setEditingId(null)}
        />
        <TaskList
          tasks={tasks}
          filter={filter}
          onFilterChange={setFilter}
          onToggleComplete={handleToggleComplete}
          onEdit={setEditingId}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}
