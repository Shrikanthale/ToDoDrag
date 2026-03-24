import { STORAGE_KEY } from '../utils/constants'

/**
 * Load persisted app slice from localStorage (tasks + UI prefs).
 */
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* quota / private mode */
  }
}

/** Merge into existing stored object so tasks / theme / profile do not clobber each other. */
export function patchState(partial) {
  const cur = loadState() || {}
  saveState({ ...cur, ...partial })
}
