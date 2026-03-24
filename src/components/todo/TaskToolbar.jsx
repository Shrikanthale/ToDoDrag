import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { motion } from 'motion/react'
import { useTodos } from '../../hooks/useTodos'
import { FILTER } from '../../utils/constants'
import { GlassSurface } from '../ui/GlassSurface'

/**
 * Search, completion filter chips, add-task CTA, drag-status hint.
 */
export function TaskToolbar({ onAddClick }) {
  const theme = useTheme()
  const { filter, search, setFilter, setSearch } = useTodos()

  const dragPaused = filter !== FILTER.ALL || Boolean(search.trim())

  return (
    <GlassSurface
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2,
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
      >
        <TextField
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          fullWidth
          sx={{ maxWidth: { md: 360 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
          }}
        />

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          flexWrap="wrap"
          justifyContent={{ xs: 'space-between', md: 'flex-end' }}
        >
          <ToggleButtonGroup
            exclusive
            size="small"
            value={filter}
            onChange={(_, v) => v != null && setFilter(v)}
            sx={{
              flexWrap: 'wrap',
              '& .MuiToggleButton-root': {
                px: 1.5,
                textTransform: 'none',
                fontWeight: 600,
              },
            }}
          >
            <ToggleButton value={FILTER.ALL}>All</ToggleButton>
            <ToggleButton value={FILTER.PENDING}>Pending</ToggleButton>
            <ToggleButton value={FILTER.COMPLETED}>Completed</ToggleButton>
          </ToggleButtonGroup>

          <Box
            component={motion.div}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            sx={{ display: 'inline-block' }}
          >
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={onAddClick}
              sx={{
                borderRadius: 2,
                px: 2,
                boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.35)}`,
              }}
            >
              New task
            </Button>
          </Box>
        </Stack>
      </Stack>

      {dragPaused ? (
        <Box sx={{ mt: 2, textAlign: 'left' }}>
          <Tooltip title="Filters and search hide some cards, so drag-and-drop is paused to keep order consistent.">
            <Chip
              size="small"
              label="Reordering paused — show All and clear search to drag"
              variant="outlined"
              sx={{
                borderColor: alpha(theme.palette.secondary.main, 0.45),
                color: 'secondary.light',
              }}
            />
          </Tooltip>
        </Box>
      ) : (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'block' }}>
          Drag the handle to reorder within a column or move across columns.
        </Typography>
      )}
    </GlassSurface>
  )
}
