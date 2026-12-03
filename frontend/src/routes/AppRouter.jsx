import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'

function PagePlaceholder() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <h1 className="text-2xl font-black text-slate-950">ENTRADA</h1>
        <p className="mt-2 text-sm text-gray-500">
          This page is part of the next implementation phase.
        </p>
      </div>
    </main>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<PagePlaceholder />} />
      <Route path="/checkout" element={<PagePlaceholder />} />
      <Route path="/create-event" element={<PagePlaceholder />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/events/:eventId" element={<PagePlaceholder />} />
      <Route path="/login" element={<PagePlaceholder />} />
      <Route path="/profile" element={<PagePlaceholder />} />
      <Route path="/register" element={<PagePlaceholder />} />
      <Route path="*" element={<PagePlaceholder />} />
    </Routes>
  )
}
