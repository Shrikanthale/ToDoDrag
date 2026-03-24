import { alpha, createTheme } from '@mui/material/styles'

/**
 * MUI theme tuned for glass surfaces and gradient shell (light / dark).
 */
export function createAppTheme(mode) {
  const isDark = mode === 'dark'

  const glassBorder = isDark ? alpha('#fff', 0.12) : alpha('#fff', 0.55)

  return createTheme({
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: {
        main: '#8b5cf6',
        light: '#a78bfa',
        dark: '#6d28d9',
      },
      secondary: {
        main: '#22d3ee',
        light: '#67e8f9',
        dark: '#0891b2',
      },
      success: { main: '#34d399' },
      warning: { main: '#fbbf24' },
      error: { main: '#f87171' },
      background: {
        default: isDark ? '#07060d' : '#f3f0ff',
        paper: isDark ? alpha('#1a1625', 0.85) : alpha('#ffffff', 0.75),
      },
      text: {
        primary: isDark ? alpha('#fff', 0.92) : alpha('#0f0a1a', 0.9),
        secondary: isDark ? alpha('#fff', 0.62) : alpha('#0f0a1a', 0.55),
      },
      divider: glassBorder,
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"DM Sans", "Segoe UI", system-ui, sans-serif',
      h4: { fontWeight: 700, letterSpacing: '-0.02em' },
      h6: { fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarColor: isDark ? '#444 #1a1625' : '#c4b5fd #f3f0ff',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 12,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  })
}

/** Shared glass / neumorphic surface tokens (use with `useTheme()`). */
export function glassTokens(theme) {
  const isDark = theme.palette.mode === 'dark'
  return {
    border: isDark ? alpha('#fff', 0.12) : alpha('#fff', 0.55),
    bg: alpha(theme.palette.background.paper, isDark ? 0.45 : 0.65),
    shadow: isDark
      ? '0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)'
      : '0 8px 32px rgba(99, 102, 241, 0.14), inset 0 1px 0 rgba(255,255,255,0.95)',
    lift: isDark
      ? '0 4px 20px rgba(0,0,0,0.35)'
      : '0 4px 20px rgba(99, 102, 241, 0.12)',
  }
}
