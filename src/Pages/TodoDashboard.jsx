import { Box, Container } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { useSnackbar } from 'notistack'
import { useEffect, useState } from 'react'
import { AppHeader } from '../components/layout/AppHeader'
import { KanbanBoard } from '../components/todo/KanbanBoard'
import { TaskDialog } from '../components/todo/TaskDialog'
import { TaskToolbar } from '../components/todo/TaskToolbar'
import { EmptyBoardState } from '../components/ui/EmptyBoardState'
import { KanbanSkeleton } from '../components/ui/KanbanSkeleton'
import { useTodos } from '../hooks/useTodos'

/**
 * Main SaaS-style todo workspace: toolbar, Kanban, dialogs, empty & loading states.
 */
export default function TodoDashboard() {
  const theme = useTheme()
  const { enqueueSnackbar } = useSnackbar()
  const { tasks, hydrated, addTask, updateTask, deleteTask } = useTodos()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [formKey, setFormKey] = useState(0)
  const [showSkeleton, setShowSkeleton] = useState(true)

  useEffect(() => {
    if (!hydrated) return
    const t = window.setTimeout(() => setShowSkeleton(false), 500)
    return () => window.clearTimeout(t)
  }, [hydrated])

  const bumpFormKey = () => setFormKey((k) => k + 1)

  const openCreate = () => {
    setEditing(null)
    bumpFormKey()
    setDialogOpen(true)
  }

  const openEdit = (task) => {
    setEditing(task)
    bumpFormKey()
    setDialogOpen(true)
  }

  const closeDialog = () => {
    setDialogOpen(false)
    setEditing(null)
  }

  const handleSave = (payload) => {
    if (payload.id) {
      updateTask(payload)
      enqueueSnackbar('Task updated', { variant: 'success' })
    } else {
      addTask(payload)
      enqueueSnackbar('Task created', { variant: 'success' })
    }
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this task? This cannot be undone.')) return
    deleteTask(id)
    enqueueSnackbar('Task deleted', { variant: 'info' })
  }

  const empty = hydrated && tasks.length === 0
  const loading = !hydrated || showSkeleton

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 2, md: 3 },
        px: { xs: 1, sm: 2 },
        background: `radial-gradient(1200px 600px at 10% -10%, ${alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.22 : 0.12)}, transparent),
          radial-gradient(900px 500px at 100% 0%, ${alpha(theme.palette.secondary.main, theme.palette.mode === 'dark' ? 0.18 : 0.1)}, transparent),
          linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.dark, theme.palette.mode === 'dark' ? 0.15 : 0.04)} 100%)`,
      }}
    >
      <Container maxWidth="xl" sx={{ textAlign: 'left' }}>
        <AppHeader />

        <TaskToolbar onAddClick={openCreate} />

        {loading ? (
          <KanbanSkeleton />
        ) : empty ? (
          <EmptyBoardState onAddClick={openCreate} />
        ) : (
          <KanbanBoard onEditTask={openEdit} onDeleteTask={handleDelete} />
        )}

        <TaskDialog
          open={dialogOpen}
          onClose={closeDialog}
          task={editing}
          formKey={formKey}
          onSave={handleSave}
        />
      </Container>
    </Box>
  )
}
