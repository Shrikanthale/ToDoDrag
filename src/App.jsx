import { BrowserRouter } from 'react-router-dom'
import { AppProviders } from './AppProviders'
import AppRouter from './Router/AppRouter'

function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </BrowserRouter>
  )
}

export default App
