/** Column ids for Kanban + localStorage shape */
export const COLUMN_IDS = {
  TODO: 'todo',
  IN_PROGRESS: 'inProgress',
  DONE: 'done',
}

export const COLUMN_ORDER = [
  COLUMN_IDS.TODO,
  COLUMN_IDS.IN_PROGRESS,
  COLUMN_IDS.DONE,
]

export const COLUMN_LABELS = {
  [COLUMN_IDS.TODO]: 'To Do',
  [COLUMN_IDS.IN_PROGRESS]: 'In Progress',
  [COLUMN_IDS.DONE]: 'Done',
}

export const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
}

export const PRIORITY_LABELS = {
  [PRIORITY.LOW]: 'Low',
  [PRIORITY.MEDIUM]: 'Medium',
  [PRIORITY.HIGH]: 'High',
}

/** Completion filter chips */
export const FILTER = {
  ALL: 'all',
  COMPLETED: 'completed',
  PENDING: 'pending',
}

export const STORAGE_KEY = 'todoapp-saas-v1'
