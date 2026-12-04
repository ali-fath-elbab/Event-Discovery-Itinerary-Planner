import { Route, Routes } from 'react-router-dom'
import CheckoutPage from './pages/CheckoutPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route
        path="/"
        element={
          <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-4xl font-bold text-amber-500">
              ENTRADA - Phase 3
            </h1>
          </div>
        }
      />
      <Route
        path="*"
        element={
          <main className="min-h-screen flex items-center justify-center">
            <h1 className="text-4xl font-bold text-amber-500">
              404 — Page not found
            </h1>
          </main>
        }
      />
    </Routes>
  )
}
