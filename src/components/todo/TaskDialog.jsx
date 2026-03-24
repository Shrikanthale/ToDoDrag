import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material'
import { useState } from 'react'
import {
  COLUMN_IDS,
  COLUMN_LABELS,
  COLUMN_ORDER,
  PRIORITY,
  PRIORITY_LABELS,
} from '../../utils/constants'

const defaultForm = {
  title: '',
  description: '',
  priority: PRIORITY.MEDIUM,
  dueDate: '',
  column: COLUMN_IDS.TODO,
}

function taskToForm(task) {
  if (!task) return defaultForm
  return {
    title: task.title || '',
    description: task.description || '',
    priority: task.priority || PRIORITY.MEDIUM,
    dueDate: task.dueDate || '',
    column: task.column || COLUMN_IDS.TODO,
  }
}

/**
 * Inner form remounted via `formKey` whenever the dialog opens so state stays in sync.
 */
function TaskDialogForm({ task, onClose, onSave }) {
  const isEdit = Boolean(task)
  const [form, setForm] = useState(() => taskToForm(task))

  const update = (key) => (e) => {
    const v = e.target.value
    setForm((f) => ({ ...f, [key]: v }))
  }

  const handleSubmit = () => {
    if (!form.title.trim()) return
    onSave({
      ...(isEdit ? { id: task.id } : {}),
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate || null,
      column: form.column,
    })
    onClose()
  }

  return (
    <>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
        <TextField
          autoFocus
          required
          label="Title"
          fullWidth
          value={form.title}
          onChange={update('title')}
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          minRows={3}
          value={form.description}
          onChange={update('description')}
        />
        <FormControl fullWidth>
          <InputLabel id="priority-label">Priority</InputLabel>
          <Select
            labelId="priority-label"
            label="Priority"
            value={form.priority}
            onChange={update('priority')}
          >
            {Object.values(PRIORITY).map((p) => (
              <MenuItem key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Due date"
          type="date"
          fullWidth
          value={form.dueDate}
          onChange={update('dueDate')}
          InputLabelProps={{ shrink: true }}
        />
        <FormControl fullWidth>
          <InputLabel id="column-label">Column</InputLabel>
          <Select
            labelId="column-label"
            label="Column"
            value={form.column}
            onChange={update('column')}
          >
            {COLUMN_ORDER.map((c) => (
              <MenuItem key={c} value={c}>
                {COLUMN_LABELS[c]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={!form.title.trim()}>
          {isEdit ? 'Save changes' : 'Create task'}
        </Button>
      </DialogActions>
    </>
  )
}

/**
 * Modal to create or edit a task (title, description, priority, due date, column).
 */
export function TaskDialog({ open, onClose, task, onSave, formKey }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="body">
      <DialogTitle>{task ? 'Edit task' : 'New task'}</DialogTitle>
      {open ? (
        <TaskDialogForm key={formKey} task={task} onClose={onClose} onSave={onSave} />
      ) : null}
    </Dialog>
  )
}
