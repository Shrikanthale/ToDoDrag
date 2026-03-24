import { alpha } from '@mui/material/styles'
import { PRIORITY } from './constants'

/** MUI-friendly chip colors per priority level */
export function priorityChipSx(priority, theme) {
  const isDark = theme.palette.mode === 'dark'
  const soft = (c) => alpha(c, isDark ? 0.22 : 0.14)

  switch (priority) {
    case PRIORITY.HIGH:
      return {
        bgcolor: soft(theme.palette.error.main),
        color: theme.palette.error.light,
        borderColor: alpha(theme.palette.error.main, 0.35),
      }
    case PRIORITY.MEDIUM:
      return {
        bgcolor: soft(theme.palette.warning.main),
        color: theme.palette.warning.light,
        borderColor: alpha(theme.palette.warning.main, 0.35),
      }
    default:
      return {
        bgcolor: soft(theme.palette.success.main),
        color: theme.palette.success.light,
        borderColor: alpha(theme.palette.success.main, 0.35),
      }
  }
}
