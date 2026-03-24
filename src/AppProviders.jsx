import { CssBaseline, ThemeProvider } from '@mui/material'
import { useMemo } from 'react'
import { SnackbarProvider } from 'notistack'
import { ThemeModeProvider } from './context/ThemeModeContext.jsx'
import { TodoProvider } from './context/TodoContext.jsx'
import { UserProfileProvider } from './context/UserProfileContext.jsx'
import { useThemeMode } from './hooks/useThemeMode'
import { createAppTheme } from './theme/appTheme'

function ThemedShell({ children }) {
  const { mode } = useThemeMode()
  const theme = useMemo(() => createAppTheme(mode), [mode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider
        maxSnack={4}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={3200}
      >
        <TodoProvider>{children}</TodoProvider>
      </SnackbarProvider>
    </ThemeProvider>
  )
}

/**
 * Global providers: theme mode, MUI theme, toasts, todos, profile.
 */
export function AppProviders({ children }) {
  return (
    <ThemeModeProvider>
      <UserProfileProvider>
        <ThemedShell>{children}</ThemedShell>
      </UserProfileProvider>
    </ThemeModeProvider>
  )
}
