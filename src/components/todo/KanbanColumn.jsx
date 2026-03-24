import { Box, Stack, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { COLUMN_LABELS } from '../../utils/constants'
import { GlassSurface } from '../ui/GlassSurface'
import { TaskCard } from './TaskCard'

/**
 * One Kanban column: droppable zone + vertical sortable task list.
 */
export function KanbanColumn({
  columnId,
  taskIds,
  tasksById,
  dragDisabled,
  onEdit,
  onDelete,
  onToggle,
}) {
  const theme = useTheme()
  const { setNodeRef, isOver } = useDroppable({ id: columnId })

  return (
    <GlassSurface
      ref={setNodeRef}
      sx={{
        p: 2,
        minHeight: { xs: 240, md: 360 },
        flex: 1,
        borderColor: isOver
          ? alpha(theme.palette.primary.main, 0.55)
          : undefined,
        boxShadow: isOver
          ? `0 0 0 2px ${alpha(theme.palette.primary.main, 0.25)}`
          : undefined,
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="overline" sx={{ letterSpacing: 2, fontWeight: 700 }}>
          {COLUMN_LABELS[columnId]}
        </Typography>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {taskIds.length}
        </Typography>
      </Stack>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <Box sx={{ minHeight: 48 }}>
          {taskIds.length === 0 ? (
            <Box
              sx={{
                py: 4,
                px: 1,
                borderRadius: 2,
                border: `1px dashed ${alpha(theme.palette.divider, 0.8)}`,
                color: 'text.secondary',
                textAlign: 'center',
                typography: 'caption',
              }}
            >
              Drop tasks here
            </Box>
          ) : null}
          {taskIds.map((id) => {
            const task = tasksById[id]
            if (!task) return null
            return (
              <TaskCard
                key={id}
                task={task}
                dragDisabled={dragDisabled}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            )
          })}
        </Box>
      </SortableContext>
    </GlassSurface>
  )
}
