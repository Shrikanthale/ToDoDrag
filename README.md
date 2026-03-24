# Flowboard — premium React + MUI todo workspace

Kanban-style tasks with drag-and-drop, filters, search, priorities, due dates, dark/light theme, and local persistence.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Vite dev server with HMR |
| `npm run build`| Production bundle        |
| `npm run preview` | Serve `dist` locally  |
| `npm run lint` | ESLint                   |

## Stack

- React 19, Vite 8, React Router 7  
- Material UI 7 + Emotion  
- [@dnd-kit](https://dndkit.com/) (sortable multi-column board)  
- [Motion](https://motion.dev/) (`motion/react`) for UI animation  
- [notistack](https://notistack.com/) toasts  
- State: `useReducer` + Context; tasks and preferences in `localStorage` (key: `todoapp-saas-v1`)

## Project layout

- `src/Pages` — route-level screens  
- `src/Router` — `react-router-dom` routes  
- `src/components` — layout, todo UI, shared UI  
- `src/context` — providers and context instances  
- `src/hooks` — `useTodos`, `useThemeMode`, `useUserProfile`  
- `src/services` — `localStorage` helpers  
- `src/theme` — MUI theme factory  
- `src/utils` — constants, task helpers, priority styling  

Drag-and-drop is enabled when the filter is **All** and search is empty, so column order stays consistent when some cards are hidden.
