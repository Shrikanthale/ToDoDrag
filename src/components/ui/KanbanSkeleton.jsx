import { Box, Skeleton, Stack, Typography } from '@mui/material'
import { COLUMN_LABELS, COLUMN_ORDER } from '../../utils/constants'
import { GlassSurface } from './GlassSurface'

/**
 * Loading placeholders for the three Kanban columns.
 */
export function KanbanSkeleton() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 2,
        alignItems: 'start',
      }}
    >
      {COLUMN_ORDER.map((col) => (
        <GlassSurface key={col} sx={{ p: 2, minHeight: 320 }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
            {COLUMN_LABELS[col]}
          </Typography>
          <Skeleton variant="text" width="55%" height={28} sx={{ mb: 2 }} />
          <Stack spacing={1.5}>
            {[1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                variant="rounded"
                height={96}
                sx={{ borderRadius: 2 }}
              />
            ))}
          </Stack>
        </GlassSurface>
      ))}
    </Box>
  )
}
