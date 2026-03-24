import { Route, Routes } from 'react-router-dom'
import TodoDashboard from '../Pages/TodoDashboard'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<TodoDashboard />} />
    </Routes>
  )
}

export default AppRouter