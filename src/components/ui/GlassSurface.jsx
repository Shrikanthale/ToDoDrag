import { Box } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { forwardRef } from 'react'
import { glassTokens } from '../../theme/appTheme'

/**
 * Glassmorphism panel: blur, translucent fill, soft border (responsive).
 */
export const GlassSurface = forwardRef(function GlassSurface(
  { children, sx = {}, ...props },
  ref,
) {
  const theme = useTheme()
  const g = glassTokens(theme)

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        borderRadius: 3,
        border: `1px solid ${g.border}`,
        background: alpha(theme.palette.background.paper, theme.palette.mode === 'dark' ? 0.35 : 0.55),
        backdropFilter: 'blur(18px) saturate(160%)',
        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
        boxShadow: g.shadow,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  )
})
