import AppRouter from './routes/AppRouter.jsx'
import { AppDataProvider } from './context/AppDataContext.jsx'

export default function App() {
  return (
    <AppDataProvider>
      <AppRouter />
    </AppDataProvider>
  )
}
