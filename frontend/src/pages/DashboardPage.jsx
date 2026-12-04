import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AttendanceChart from '../components/dashboard/AttendanceChart.jsx'
import CategoryChart from '../components/dashboard/CategoryChart.jsx'
import DashboardPromo from '../components/dashboard/DashboardPromo.jsx'
import DashboardStats from '../components/dashboard/DashboardStats.jsx'
import SavedEvents from '../components/dashboard/SavedEvents.jsx'
import TicketModal from '../components/dashboard/TicketModal.jsx'
import UpcomingBookings from '../components/dashboard/UpcomingBookings.jsx'
import {
  bookings as initialBookings,
  savedEvents as initialSavedEvents,
} from '../data/dashboard.js'
import { useAppData } from '../context/AppDataContext.jsx'

const savedEventsStorageKey = 'entrada-dashboard-saved-events'

function DashboardHeader({ onPlanItinerary, name }) {
  return (
    <header className="space-y-4">
      <nav
        className="flex items-center gap-2 text-xs font-medium text-gray-400"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="hover:text-slate-800">
          Home
        </Link>
        <span>›</span>
        <span>My Account</span>
        <span>›</span>
        <span className="font-bold text-slate-900" aria-current="page">
          Dashboard
        </span>
      </nav>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            Welcome Back, {name || 'Guest'}
          </h1>
          <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
            Manage your booked cultural itineraries, ticket passes, live events, and
            exclusive seasonal perks.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onPlanItinerary}
            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm hover:bg-gray-50"
          >
            ＋ <span>Plan New Itinerary</span>
          </button>
          <Link
            to="/events"
            className="flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500"
          >
            ◎ <span>Browse Hot Events</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

function DashboardHeaderBar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-xl font-black text-slate-950 shadow-sm">
            ▣
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-950">
            ENTRADA
          </span>
        </Link>
        <div className="hidden w-72 md:block lg:w-80">
          <div className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs text-gray-400">
            ⌕ &nbsp; Search events, artists, venues...
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-4 text-xs font-semibold text-gray-600 sm:flex">
            <Link to="/" className="hover:text-slate-950">
              Home
            </Link>
            <Link to="/events" className="hover:text-slate-950">
              Events
            </Link>
            <Link to="/create-event" className="hover:text-slate-950">
              Create Event
            </Link>
            <span className="hidden text-gray-400 lg:inline">EN &nbsp; AR</span>
          </div>
          <Link
            to="/register"
            className="rounded-full bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500 sm:px-4"
          >
            Login<span className="hidden sm:inline"> / Register</span>
          </Link>
          <Link
            to="/profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-400 bg-amber-500/20 text-amber-800"
          >
            ♙
          </Link>
        </div>
      </div>
    </nav>
  )
}

function DashboardFooter() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white py-12 text-xs text-gray-500">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p>© ENTRADA 2026 - All rights reserved.</p>
        <div className="flex gap-6">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Support</span>
        </div>
      </div>
    </footer>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { activeUser, bookings: accountBookings, savedEvents: accountSavedEvents, toggleSavedEvent } = useAppData()
  const [legacySaved, setLegacySaved] = useState(() => {
    const stored = window.localStorage.getItem(savedEventsStorageKey)
    return stored ? JSON.parse(stored) : initialSavedEvents
  })
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [notice, setNotice] = useState('')
  const saved = activeUser ? accountSavedEvents.map((item) => item.event) : legacySaved
  const dashboardBookings = activeUser ? accountBookings : initialBookings
  const totalSpending = useMemo(() => dashboardBookings.reduce((sum, booking) => sum + Number(booking.total || 0), 0), [dashboardBookings])

  useEffect(() => {
    if (!activeUser) window.localStorage.setItem(savedEventsStorageKey, JSON.stringify(legacySaved))
  }, [activeUser, legacySaved])

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3000)
  }

  const removeSavedEvent = (eventId) => {
    if (activeUser) toggleSavedEvent({ id: eventId })
    else setLegacySaved((events) => events.filter((event) => event.id !== eventId))
    showNotice('Event removed from your watchlist.')
  }

  const downloadInvoice = (booking) => {
    const invoice = `ENTRADA INVOICE\nBooking: ${booking.id}\nEvent: ${booking.title}\nDate: ${booking.date} ${booking.time}\nTotal Paid: EGP ${booking.total}`
    const url = URL.createObjectURL(new Blob([invoice], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `entrada-invoice-${booking.id}.txt`
    link.click()
    URL.revokeObjectURL(url)
    showNotice('Invoice download started.')
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-slate-900">
      <DashboardHeaderBar />
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <DashboardHeader name={activeUser?.name} onPlanItinerary={() => navigate('/events')} />
        <DashboardStats bookings={dashboardBookings} savedEvents={saved} />
        <section
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          aria-label="Event Attendance Analytics"
        >
          <AttendanceChart />
          <CategoryChart />
        </section>
        <UpcomingBookings
          bookings={dashboardBookings}
          onViewTicket={setSelectedBooking}
          onAddToItinerary={(booking) =>
            showNotice(`${booking.title} added to your itinerary.`)
          }
          onDownloadInvoice={downloadInvoice}
        />
        <SavedEvents events={saved} onRemove={removeSavedEvent} />
        <DashboardPromo onAction={showNotice} />
      </main>
      <DashboardFooter />
      <TicketModal
        booking={selectedBooking}
        onClose={() => setSelectedBooking(null)}
      />
      {notice && (
        <div
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-xl"
          role="status"
        >
          {notice}
        </div>
      )}
      <span className="sr-only">Total ticket spending: EGP {totalSpending}</span>
    </div>
  )
}
