import { useCallback, useMemo, useState } from 'react'
import { loadState, patchState } from '../services/todoStorage'
import { UserProfileContext } from './user-profile-context.js'

const DEFAULT_NAME = 'SHRIKANT'

function readStoredName() {
  try {
    const s = loadState()
    if (s?.userName && typeof s.userName === 'string') return s.userName
  } catch {
    /* ignore */
  }
  return DEFAULT_NAME
}

/**
 * Display name for header avatar section (persisted).
 */
export function UserProfileProvider({ children }) {
  const [userName, setUserNameState] = useState(() => readStoredName())

  const setUserName = useCallback((name) => {
    const trimmed = name.trim() || DEFAULT_NAME
    setUserNameState(trimmed)
    patchState({ userName: trimmed })
  }, [])

  const value = useMemo(
    () => ({ userName, setUserName }),
    [userName, setUserName],
  )

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  )
}
