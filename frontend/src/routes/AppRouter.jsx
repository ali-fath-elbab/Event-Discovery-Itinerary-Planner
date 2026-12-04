import { Link, Route, Routes } from 'react-router-dom'
import ProfilePage from '../pages/ProfilePage.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/" element={
        <main className="grid flex-1 place-items-center p-6 text-center">
          <h1 className="text-4xl font-bold text-amber-600">ENTRADA - Phase 3</h1>
        </main>
      } />
      <Route path="*" element={
        <main className="mx-auto space-y-4 p-8 text-center">
          <h1 className="text-2xl font-bold">Page not found</h1>
          <Link className="underline" to="/">Return home</Link>
        </main>
      } />
    </Routes>
  )
}
