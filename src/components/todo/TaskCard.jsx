import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'motion/react'
import { PRIORITY_LABELS } from '../../utils/constants'
import { priorityChipSx } from '../../utils/prioritySx'
import { glassTokens } from '../../theme/appTheme'

/**
 * Single task row: checkbox, meta, edit/delete, optional drag handle (dnd-kit).
 */
export function TaskCard({
  task,
  dragDisabled,
  onEdit,
  onDelete,
  onToggle,
}) {
  const theme = useTheme()
  const g = glassTokens(theme)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: dragDisabled,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const due =
    task.dueDate &&
    new Date(`${task.dueDate}T12:00:00`).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })

  return (
    <Box
      ref={setNodeRef}
      style={style}
      component={motion.div}
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{
        opacity: isDragging ? 0.85 : 1,
        y: 0,
        scale: isDragging ? 1.02 : 1,
      }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      sx={{
        mb: 1.25,
        borderRadius: 2.5,
        border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
        background: alpha(theme.palette.background.paper, theme.palette.mode === 'dark' ? 0.5 : 0.92),
        boxShadow: g.lift,
        '&:hover': {
          boxShadow: isDragging ? g.lift : g.shadow,
          borderColor: alpha(theme.palette.primary.main, 0.35),
        },
      }}
    >
      <Stack direction="row" alignItems="flex-start" spacing={0.5} sx={{ p: 1.25 }}>
        {!dragDisabled && (
          <Tooltip title="Drag to reorder">
            <IconButton
              size="small"
              {...listeners}
              {...attributes}
              sx={{
                mt: 0.25,
                cursor: 'grab',
                color: 'text.secondary',
                '&:active': { cursor: 'grabbing' },
              }}
              aria-label="Drag task"
            >
              <DragIndicatorIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        <Checkbox
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          size="small"
          sx={{ mt: -0.25 }}
          inputProps={{ 'aria-label': `Mark ${task.title} complete` }}
        />

        <Box sx={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? 'text.secondary' : 'text.primary',
            }}
          >
            {task.title}
          </Typography>
          {task.description ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {task.description}
            </Typography>
          ) : null}

          <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1 }}>
            <Chip
              size="small"
              label={PRIORITY_LABELS[task.priority] || task.priority}
              sx={{
                height: 22,
                fontSize: '0.7rem',
                fontWeight: 600,
                border: '1px solid',
                ...priorityChipSx(task.priority, theme),
              }}
            />
            {due ? (
              <Chip
                size="small"
                icon={<CalendarTodayOutlinedIcon sx={{ '&&': { fontSize: 14 } }} />}
                label={due}
                variant="outlined"
                sx={{ height: 22, fontSize: '0.7rem' }}
              />
            ) : null}
          </Stack>
        </Box>

        <Stack direction="row" spacing={0}>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => onEdit(task)} aria-label="Edit task">
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Box>
  )
}

/** Lightweight clone for DragOverlay (no sortable hooks). */
export function TaskCardPreview({ task }) {
  const theme = useTheme()
  const g = glassTokens(theme)
  const due =
    task.dueDate &&
    new Date(`${task.dueDate}T12:00:00`).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })

  return (
    <Box
      sx={{
        width: 280,
        borderRadius: 2.5,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.45)}`,
        background: alpha(theme.palette.background.paper, 0.95),
        boxShadow: g.shadow,
        p: 1.25,
        textAlign: 'left',
      }}
    >
      <Typography variant="subtitle2" fontWeight={700}>
        {task.title}
      </Typography>
      <Stack direction="row" gap={0.75} sx={{ mt: 1 }}>
        <Chip
          size="small"
          label={PRIORITY_LABELS[task.priority] ?? task.priority}
          sx={{ height: 22, fontSize: '0.7rem', ...priorityChipSx(task.priority, theme) }}
        />
        {due ? (
          <Chip size="small" label={due} variant="outlined" sx={{ height: 22, fontSize: '0.7rem' }} />
        ) : null}
      </Stack>
    </Box>
  )
}
