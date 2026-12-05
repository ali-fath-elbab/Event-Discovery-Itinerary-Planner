import { useEffect } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'

import HomePage from '../pages/HomePage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import AllEventsPage from '../pages/AllEventsPage.jsx'
import EventDetailsPage from '../pages/EventDetailsPage.jsx'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import CreateEventPage from '../pages/CreateEventPage'
import CheckoutPage from '../pages/CheckoutPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import AppLayout from '../components/AppLayout.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function EventDetailsRoute() {
  const { id } = useParams()
  return <EventDetailsPage key={id} />
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center font-sans">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
        404
      </p>

      <h1 className="mt-2 text-4xl font-black text-slate-900">
        Page not found
      </h1>

      <p className="mt-3 text-sm text-slate-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/events"
        className="mt-8 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
      >
        Browse all events
      </Link>
    </div>
  )
}

export default function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<AllEventsPage />} />
          <Route path="/events/:id" element={<EventDetailsRoute />} />
          <Route path="/events/:id/edit" element={<CreateEventPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/create-event" element={<CreateEventPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
