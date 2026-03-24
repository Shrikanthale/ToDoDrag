import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { loadState, patchState } from '../services/todoStorage'
import { FILTER } from '../utils/constants'
import { groupTaskIdsByColumn } from '../utils/taskHelpers'
import { TodoContext } from './todo-app-context.js'
import { initialTodoState, todoReducer } from './todoReducer'

/**
 * Tasks, filters, and Kanban ordering — persisted to localStorage (tasks only).
 */
export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState)

  useEffect(() => {
    const saved = loadState()
    if (saved?.tasks?.length) {
      dispatch({ type: 'HYDRATE', payload: { tasks: saved.tasks } })
    } else {
      dispatch({ type: 'HYDRATE', payload: { tasks: [] } })
    }
  }, [])

  useEffect(() => {
    if (!state.hydrated) return
    patchState({ tasks: state.tasks })
  }, [state.tasks, state.hydrated])

  const setFilter = useCallback((f) => {
    dispatch({ type: 'SET_FILTER', payload: f })
  }, [])

  const setSearch = useCallback((q) => {
    dispatch({ type: 'SET_SEARCH', payload: q })
  }, [])

  const addTask = useCallback((payload) => {
    dispatch({ type: 'ADD_TASK', payload })
  }, [])

  const updateTask = useCallback((payload) => {
    dispatch({ type: 'UPDATE_TASK', payload })
  }, [])

  const deleteTask = useCallback((id) => {
    dispatch({ type: 'DELETE_TASK', payload: id })
  }, [])

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id })
  }, [])

  const reorderAfterDrag = useCallback((activeId, overId) => {
    dispatch({ type: 'REORDER_AFTER_DRAG', payload: { activeId, overId } })
  }, [])

  const groupedIds = useMemo(
    () => groupTaskIdsByColumn(state.tasks, state.filter, state.search),
    [state.tasks, state.filter, state.search],
  )

  /** Full column ids (no filter) for @dnd-kit when drag is enabled */
  const columnIdsForDrag = useMemo(
    () => groupTaskIdsByColumn(state.tasks, FILTER.ALL, ''),
    [state.tasks],
  )

  const value = useMemo(
    () => ({
      ...state,
      groupedIds,
      columnIdsForDrag,
      setFilter,
      setSearch,
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
      reorderAfterDrag,
    }),
    [
      state,
      groupedIds,
      columnIdsForDrag,
      setFilter,
      setSearch,
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
      reorderAfterDrag,
    ],
  )

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}
