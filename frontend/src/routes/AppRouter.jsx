
import { Routes, Route, Link } from 'react-router-dom'

import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import CreateEventPage from '../pages/CreateEventPage'

function HomePlaceholder() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold text-amber-500">
        ENTRADA
      </h1>

      <p className="text-slate-600">
        Home page will be connected here.
      </p>

      <div className="flex gap-4">
        <Link to="/login" className="font-semibold text-amber-700">
          Login
        </Link>

        <Link to="/create-event" className="font-semibold text-amber-700">
          Create Event
        </Link>
      </div>
    </div>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePlaceholder />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/create-event" element={<CreateEventPage />} />
    </Routes>
  )
}
