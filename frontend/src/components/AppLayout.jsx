import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Toast from './Toast.jsx'
import { useAppData } from '../context/AppDataContext.jsx'

export default function AppLayout() {
  const { toast, dismissToast } = useAppData()

  return (
    <>
      <Navbar />
      <Outlet />
      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  )
}
