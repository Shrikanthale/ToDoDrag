import { useCallback, useMemo, useState } from 'react'
import { loadState, patchState } from '../services/todoStorage'
import { ThemeModeContext } from './theme-mode-context.js'

function readStoredTheme() {
  try {
    const s = loadState()
    return s?.themeMode === 'dark' || s?.themeMode === 'light' ? s.themeMode : 'light'
  } catch {
    return 'light'
  }
}

/**
 * Light/dark preference persisted with app storage.
 */
export function ThemeModeProvider({ children }) {
  const [mode, setModeState] = useState(() => readStoredTheme())

  const setMode = useCallback((next) => {
    setModeState(next)
    patchState({ themeMode: next })
  }, [])

  const toggleMode = useCallback(() => {
    setMode((m) => (m === 'dark' ? 'light' : 'dark'))
  }, [setMode])

  const value = useMemo(
    () => ({ mode, setMode, toggleMode }),
    [mode, setMode, toggleMode],
  )

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  )
}
