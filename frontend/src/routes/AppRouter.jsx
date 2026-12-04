import { useEffect } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'

import HomePage from '../pages/HomePage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import AllEventsPage from '../pages/AllEventsPage.jsx'
import EventDetailsPage from '../pages/EventDetailsPage.jsx'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import CreateEventPage from '../pages/CreateEventPage'

import { formatCurrency } from '../utils/formatters.js'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { MaterialIcon } from '../components/Icon.jsx'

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

function CheckoutPlaceholder() {
  const location = useLocation()
  const order = location.state

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      <Navbar search="" onSearchChange={() => {}} />

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-amber-400 text-slate-950">
            <MaterialIcon name="shopping_bag" className="text-2xl" />
          </span>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-amber-700">
            Reservation Step 2 of 2
          </p>

          <h1 className="mt-1 text-3xl font-black text-slate-900">
            Checkout
          </h1>

          {order ? (
            <>
              <p className="mt-3 text-sm text-slate-600">
                {order.event.title} &bull; {order.event.venue}
              </p>

              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4 py-3">
                    <span className="font-semibold text-slate-900">
                      {item.quantity} &times; {item.name}
                    </span>

                    <span className="text-slate-600">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-baseline justify-between text-lg font-black text-slate-900">
                Total Amount
                <span>{formatCurrency(order.total)}</span>
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              Your selected tickets will appear here.
            </p>
          )}

          <Link
            to="/events"
            className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
          >
            Back to all events
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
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
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<AllEventsPage />} />
        <Route path="/events/:id" element={<EventDetailsRoute />} />
        <Route path="/checkout" element={<CheckoutPlaceholder />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/create-event" element={<CreateEventPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<PagePlaceholder />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}