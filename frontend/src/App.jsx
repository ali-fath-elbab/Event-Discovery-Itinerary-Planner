import AppRouter from './routes/AppRouter.jsx'
import {
  AppDataProvider,
  useAppData,
} from './context/AppDataContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Toast from './components/Toast.jsx'

function GlobalToast() {
  const { toast, dismissToast } = useAppData()

  return <Toast toast={toast} onDismiss={dismissToast} />
}

export default function App() {
  return (
    <AppDataProvider>
      <ThemeProvider>
        <GlobalToast />
        <AppRouter />
      </ThemeProvider>
    </AppDataProvider>
  )
}