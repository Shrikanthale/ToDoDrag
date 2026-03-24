import { COLUMN_IDS } from '../utils/constants'
import {
  nextSortOrder,
  renumberColumn,
  reorderTasksAfterDrag,
} from '../utils/taskHelpers'

export const initialTodoState = {
  tasks: [],
  filter: 'all',
  search: '',
  hydrated: false,
}

function newTask(payload) {
  const {
    title,
    description = '',
    priority,
    dueDate,
    column = COLUMN_IDS.TODO,
    sortOrder,
  } = payload
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    completed: false,
    column,
    priority,
    dueDate: dueDate || null,
    sortOrder,
    createdAt: Date.now(),
  }
}

export function todoReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': {
      const { tasks = [], filter, search } = action.payload || {}
      return {
        ...state,
        tasks: Array.isArray(tasks) ? tasks : [],
        ...(filter != null ? { filter } : {}),
        ...(search != null ? { search } : {}),
        hydrated: true,
      }
    }
    case 'SET_FILTER':
      return { ...state, filter: action.payload }
    case 'SET_SEARCH':
      return { ...state, search: action.payload }
    case 'ADD_TASK': {
      const col = action.payload.column || COLUMN_IDS.TODO
      const inCol = state.tasks.filter((t) => t.column === col)
      const task = newTask({
        ...action.payload,
        column: col,
        sortOrder: nextSortOrder(inCol),
      })
      return { ...state, tasks: [...state.tasks, task] }
    }
    case 'UPDATE_TASK': {
      const { id, ...updates } = action.payload
      const prev = state.tasks.find((t) => t.id === id)
      if (!prev) return state

      let tasks = state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t))
      const next = tasks.find((t) => t.id === id)

      if (updates.column != null && prev.column !== next.column) {
        const destPeers = tasks.filter((t) => t.column === next.column && t.id !== id)
        const sortOrder = nextSortOrder(destPeers)
        tasks = tasks.map((t) => (t.id === id ? { ...t, sortOrder } : t))
        tasks = renumberColumn(tasks, prev.column)
      }

      return { ...state, tasks }
    }
    case 'DELETE_TASK': {
      const id = action.payload
      const removed = state.tasks.find((t) => t.id === id)
      if (!removed) return state
      let tasks = state.tasks.filter((t) => t.id !== id)
      tasks = renumberColumn(tasks, removed.column)
      return { ...state, tasks }
    }
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t,
        ),
      }
    case 'REORDER_AFTER_DRAG': {
      const { activeId, overId } = action.payload
      return {
        ...state,
        tasks: reorderTasksAfterDrag(state.tasks, activeId, overId),
      }
    }
    default:
      return state
  }
}
