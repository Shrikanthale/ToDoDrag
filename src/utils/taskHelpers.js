import { COLUMN_ORDER } from './constants'

/**
 * Returns task ids per column sorted by `sortOrder`, only for tasks passing filter + search.
 */
export function groupTaskIdsByColumn(tasks, filter, searchQuery) {
  const q = (searchQuery || '').trim().toLowerCase()
  const byColumn = Object.fromEntries(COLUMN_ORDER.map((c) => [c, []]))

  const matchesFilter = (task) => {
    if (filter === 'completed' && !task.completed) return false
    if (filter === 'pending' && task.completed) return false
    return true
  }

  const matchesSearch = (task) => {
    if (!q) return true
    return (
      task.title.toLowerCase().includes(q) ||
      (task.description && task.description.toLowerCase().includes(q))
    )
  }

  const visible = tasks.filter((t) => matchesFilter(t) && matchesSearch(t))
  for (const col of COLUMN_ORDER) {
    byColumn[col] = visible
      .filter((t) => t.column === col)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((t) => t.id)
  }
  return byColumn
}

export function nextSortOrder(tasksInColumn) {
  if (!tasksInColumn.length) return 0
  return Math.max(...tasksInColumn.map((t) => t.sortOrder)) + 1
}

/** Normalize `sortOrder` to 0..n-1 within one column. */
export function renumberColumn(tasks, columnId) {
  const ids = tasks
    .filter((t) => t.column === columnId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((t) => t.id)
  const orderMap = new Map(ids.map((id, i) => [id, i]))
  return tasks.map((t) =>
    t.column === columnId ? { ...t, sortOrder: orderMap.get(t.id) } : t,
  )
}

export function findTask(tasks, id) {
  return tasks.find((t) => t.id === id)
}

/**
 * Rebuild column + sortOrder after a sortable drag (same or cross-column).
 */
export function reorderTasksAfterDrag(tasks, activeId, overId) {
  const active = tasks.find((t) => t.id === activeId)
  if (!active) return tasks

  const overIsColumn = COLUMN_ORDER.includes(overId)
  const overTask = overIsColumn ? null : tasks.find((t) => t.id === overId)
  if (!overIsColumn && !overTask) return tasks

  const targetColumn = overIsColumn ? overId : overTask.column
  const withoutActive = tasks.filter((t) => t.id !== activeId)

  const perCol = Object.fromEntries(
    COLUMN_ORDER.map((c) => [
      c,
      withoutActive
        .filter((t) => t.column === c)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((t) => t.id),
    ]),
  )

  const list = [...perCol[targetColumn]]
  let insertAt = list.length
  if (overTask) {
    const idx = list.indexOf(overId)
    if (idx >= 0) insertAt = idx
  }
  list.splice(insertAt, 0, activeId)
  perCol[targetColumn] = list

  const posById = new Map()
  for (const col of COLUMN_ORDER) {
    perCol[col].forEach((id, idx) => {
      posById.set(id, { column: col, sortOrder: idx })
    })
  }

  return tasks.map((t) => {
    const pos = posById.get(t.id)
    if (!pos) return t
    return { ...t, column: pos.column, sortOrder: pos.sortOrder }
  })
}
