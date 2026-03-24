import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { Box } from '@mui/material'
import { useMemo, useState } from 'react'
import { useTodos } from '../../hooks/useTodos'
import { COLUMN_ORDER, FILTER } from '../../utils/constants'
import { KanbanColumn } from './KanbanColumn'
import { TaskCardPreview } from './TaskCard'

/**
 * Multi-column drag-and-drop board (@dnd-kit). Drag disabled when filtering or searching.
 */
export function KanbanBoard({ onEditTask, onDeleteTask }) {
  const {
    tasks,
    filter,
    search,
    columnIdsForDrag,
    groupedIds,
    toggleTask,
    reorderAfterDrag,
  } = useTodos()

  const [activeId, setActiveId] = useState(null)

  const dragEnabled = filter === FILTER.ALL && !search.trim()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const tasksById = useMemo(
    () => Object.fromEntries(tasks.map((t) => [t.id, t])),
    [tasks],
  )

  const columnsForLayout = dragEnabled ? columnIdsForDrag : groupedIds

  const handleDragStart = ({ active }) => {
    setActiveId(active.id)
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null)
    if (!over || active.id === over.id) return
    reorderAfterDrag(String(active.id), String(over.id))
  }

  const handleDragCancel = () => setActiveId(null)

  const activeTask = activeId ? tasksById[activeId] : null

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 2,
          alignItems: 'stretch',
        }}
      >
        {COLUMN_ORDER.map((col) => (
          <KanbanColumn
            key={col}
            columnId={col}
            taskIds={columnsForLayout[col] || []}
            tasksById={tasksById}
            dragDisabled={!dragEnabled}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onToggle={toggleTask}
          />
        ))}
      </Box>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.22,1,0.36,1)' }}>
        {activeTask ? <TaskCardPreview task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  )
}
