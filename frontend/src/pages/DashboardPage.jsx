import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AttendanceChart from '../components/dashboard/AttendanceChart.jsx'
import CategoryChart from '../components/dashboard/CategoryChart.jsx'
import RoleSummaryStats from '../components/dashboard/RoleSummaryStats.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import TicketModal from '../components/dashboard/TicketModal.jsx'
import UpcomingBookings from '../components/dashboard/UpcomingBookings.jsx'
import { formatBookingForDashboard } from '../data/bookingCatalog.js'
import { useAppData } from '../context/AppDataContext.jsx'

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

function isQualifyingBooking(booking) {
  const status = String(
    booking.status || booking.paymentStatus || 'confirmed',
  ).toLowerCase()
  return !['failed', 'canceled', 'cancelled', 'draft', 'refunded'].includes(status)
}

function nonNegativeNumber(value) {
  const number = Number(value)
  return Number.isFinite(number) && number > 0 ? number : 0
}

function bookingAmount(booking) {
  const paid = nonNegativeNumber(
    booking.totalPaid ?? booking.amountPaid ?? booking.total,
  )
  const refund = nonNegativeNumber(
    booking.refundAmount ?? booking.refundedAmount ?? booking.refund ?? 0,
  )
  return Math.max(0, paid - refund)
}

function bookingTicketCount(booking) {
  const items = Array.isArray(booking.items) ? booking.items : []
  const itemCount = items.reduce(
    (sum, item) => sum + nonNegativeNumber(item.quantity),
    0,
  )
  return itemCount || nonNegativeNumber(booking.quantity) || 1
}

function bookingDate(booking) {
  const value = booking.createdAt || booking.confirmedAt || booking.dateISO
  const date = value ? new Date(value) : null
  return date && !Number.isNaN(date.getTime()) ? date : null
}

function eventDate(booking, events) {
  const event =
    events.find(
      (item) => String(item.id) === String(booking.eventId ?? booking.event?.id),
    ) || booking.event
  const value = event?.dateISO || booking.eventDate || booking.dateISO
  if (!value) return null
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

function isUpcomingBooking(booking, events) {
  const date = eventDate(booking, events)
  if (!date) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date >= today
}

function getBookingAnalytics(bookings, events) {
  const byId = new Map(events.map((event) => [String(event.id), event]))
  const qualifying = bookings.filter(isQualifyingBooking)
  const dataByYear = {}
  const categoryCounts = new Map()

  qualifying.forEach((booking) => {
    const date = bookingDate(booking)
    if (date) {
      const year = String(date.getFullYear())
      dataByYear[year] ||= Array(12).fill(0)
      dataByYear[year][date.getMonth()] += 1
    }
    const event = booking.event?.category
      ? booking.event
      : byId.get(String(booking.event?.id ?? booking.eventId)) || booking.event
    const category = event?.category || 'Other'
    categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1)
  })

  return {
    qualifying,
    total: qualifying.reduce((sum, booking) => sum + bookingAmount(booking), 0),
    dataByYear,
    categories: [...categoryCounts.entries()].map(([name, count]) => ({
      name,
      count,
    })),
  }
}

function getSavedEventCategories(savedEvents, events) {
  const byId = new Map(events.map((event) => [String(event.id), event]))
  const counts = new Map()

  savedEvents.forEach((savedEvent) => {
    const event = savedEvent?.event?.category
      ? savedEvent.event
      : byId.get(String(savedEvent?.eventId)) || savedEvent?.event
    const category = event?.category || 'Other'
    counts.set(category, (counts.get(category) || 0) + 1)
  })

  return [...counts.entries()].map(([name, count]) => ({ name, count }))
}

function AdminEventListSkeleton() {
  return Array.from({ length: 3 }, (_, index) => (
    <div
      key={index}
      aria-hidden="true"
      className="flex animate-pulse items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
    >
      <div className="h-16 w-20 rounded-xl bg-slate-200" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-3 w-1/2 rounded bg-slate-100" />
      </div>
    </div>
  ))
}

function AdminDashboardContent({
  events,
  bookings,
  analytics,
  loading,
  onRequestDelete,
}) {
  const bookingItems = analytics.qualifying
  const recentEvents = events.slice().reverse()
  const recentBookings = [...bookingItems]
    .sort((a, b) =>
      String(b.createdAt || '').localeCompare(String(a.createdAt || '')),
    )
    .slice(0, 5)

  return (
    <>
      <RoleSummaryStats
        extraCard={{
          icon: 'EGP',
          label: 'Total Revenue',
          value: analytics.total,
          detail: 'Final confirmed amounts paid',
          detailClass: 'text-emerald-600',
        }}
        stats={[
          {
            icon: '◈',
            label: 'Published Events',
            value: events.length,
            detail: 'Live in the shared catalog',
          },
          {
            icon: '▣',
            label: 'Total Bookings',
            value: analytics.qualifying.length,
            detail: 'Confirmed across all accounts',
            detailClass: 'text-amber-700',
          },
          {
            icon: '♙',
            label: 'Registered Users',
            value: bookings.usersCount,
            detail: 'Demo and registered accounts',
            detailClass: 'text-gray-500',
          },
        ]}
        loading={loading}
      />
      <section
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        aria-label="Admin financial analytics"
      >
        <AttendanceChart
          dataByYear={analytics.revenueByYear}
          title="Revenue Over Time"
          measure="revenue"
          loading={loading}
        />
        <CategoryChart
          data={analytics.categories}
          title="Bookings by Category"
          loading={loading}
        />
      </section>
      <section
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        aria-label="Admin activity"
      >
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
              Recently Published Events
            </h2>
            <p className="text-xs font-medium text-gray-400">
              Shared events available to every account
            </p>
          </div>
          <div className="space-y-3" aria-busy={loading}>
            {loading ? (
              <AdminEventListSkeleton />
            ) : (
              recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex flex-wrap items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md"
                >
                  <img
                    src={event.image}
                    alt=""
                    className="h-16 w-20 rounded-xl object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-slate-950">
                      {event.title}
                    </span>
                    <span className="mt-1 block truncate text-xs text-gray-500">
                      {event.venue} · {event.date}
                    </span>
                  </span>
                  <Link
                    to={`/events/${event.id}`}
                    className="text-xs font-bold text-amber-700"
                  >
                    View
                  </Link>
                  <Link
                    to={`/events/${event.id}/edit`}
                    className="text-xs font-bold text-slate-700"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="text-xs font-bold text-red-700"
                    onClick={() => onRequestDelete(event)}
                    aria-label={`Delete ${event.title}`}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
            {!loading && recentEvents.length === 0 && (
              <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
                No published events yet.
              </p>
            )}
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
              Recent Bookings
            </h2>
            <p className="text-xs font-medium text-gray-400">
              Confirmed bookings across all signed-in accounts
            </p>
          </div>
          <div className="space-y-3">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-sm font-bold text-slate-950">
                    {booking.event?.title || booking.title || 'Event booking'}
                  </p>
                  <span className="shrink-0 text-xs font-extrabold text-amber-700">
                    EGP {bookingAmount(booking).toLocaleString()}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {booking.date || 'Date pending'} · {bookingTicketCount(booking)}{' '}
                  ticket(s)
                </p>
              </div>
            ))}
            {recentBookings.length === 0 && (
              <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
                No bookings yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const {
    activeUser,
    users,
    events,
    eventsLoading,
    eventsError,
    reloadEvents,
    deleteEvent,
    bookings: accountBookings,
    allBookings,
    savedEvents: accountSavedEvents,
  } = useAppData()
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [notice, setNotice] = useState('')
  const isAdmin = activeUser?.role === 'admin'
  const dashboardBookings = useMemo(
    () =>
      activeUser
        ? accountBookings
            .filter(isQualifyingBooking)
            .filter((booking) => isUpcomingBooking(booking, events))
            .map((booking) => formatBookingForDashboard(booking, events))
        : [],
    [activeUser, accountBookings, events],
  )
  const analytics = useMemo(() => {
    const scope = activeUser ? (isAdmin ? allBookings : accountBookings) : []
    const result = getBookingAnalytics(scope, events)
    const revenueByYear = {}
    scope.filter(isQualifyingBooking).forEach((booking) => {
      const date = bookingDate(booking)
      if (!date) return
      const year = String(date.getFullYear())
      revenueByYear[year] ||= Array(12).fill(0)
      revenueByYear[year][date.getMonth()] += bookingAmount(booking)
    })
    return { ...result, revenueByYear }
  }, [activeUser, isAdmin, allBookings, accountBookings, events])
  const savedEventCategories = useMemo(
    () => getSavedEventCategories(accountSavedEvents, events),
    [accountSavedEvents, events],
  )
  const totalSpending = analytics.total

  const handleCloseTicket = useCallback(() => setSelectedBooking(null), [])

  const handleDeleteConfirm = async () => {
    if (!pendingDelete || deleting) return
    setDeleting(true)
    try {
      const deleted = await deleteEvent(pendingDelete.id)
      if (deleted) setPendingDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3000)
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
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <DashboardHeader
          name={activeUser?.name}
          onPlanItinerary={() => navigate('/events')}
        />
        {eventsError && (
          <ErrorAlert
            title="Could not load live events"
            message={eventsError}
            onRetry={() => reloadEvents()}
          />
        )}
        {isAdmin ? (
          <AdminDashboardContent
            events={events}
            onRequestDelete={setPendingDelete}
            bookings={{ items: allBookings, usersCount: users.length }}
            analytics={analytics}
            loading={eventsLoading}
          />
        ) : (
          <>
            <RoleSummaryStats
              extraCard={{
                icon: 'EGP',
                label: 'Total Spent',
                value: analytics.total,
                detail: 'Final confirmed amounts paid',
                detailClass: 'text-emerald-600',
              }}
              stats={[
                {
                  icon: '▣',
                  label: 'My Bookings',
                  value: analytics.qualifying.length,
                  detail: analytics.qualifying.length
                    ? 'Confirmed in your account'
                    : 'No bookings yet',
                },
                {
                  icon: '◈',
                  label: 'My Tickets',
                  value: analytics.qualifying.reduce(
                    (sum, booking) => sum + bookingTicketCount(booking),
                    0,
                  ),
                  detail: analytics.qualifying.length
                    ? 'Tickets ready in your account'
                    : 'Tickets appear after checkout',
                  detailClass: 'text-amber-700',
                },
                {
                  icon: '♡',
                  label: 'Saved Events',
                  value: accountSavedEvents.length,
                  detail: accountSavedEvents.length
                    ? 'Saved to your watchlist'
                    : 'Your watchlist is empty',
                  detailClass: 'text-gray-500',
                },
              ]}
            />
            <section
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              aria-label="Event Attendance Analytics"
            >
              <AttendanceChart
                dataByYear={analytics.dataByYear}
                title="Bookings Over Time"
                measure="bookings"
              />
              <CategoryChart
                data={savedEventCategories}
                title="Saved Events by Category"
                description="Saved events grouped by category"
                totalLabel="Saved Events"
                emptyMessage="No saved events yet."
                footer="Based on events saved to your watchlist."
              />
            </section>
            <UpcomingBookings
              bookings={dashboardBookings}
              onViewTicket={setSelectedBooking}
              onAddToItinerary={(booking) =>
                showNotice(`${booking.title} added to your itinerary.`)
              }
              onDownloadInvoice={downloadInvoice}
            />
          </>
        )}
      </main>
      <DashboardFooter />
      <TicketModal booking={selectedBooking} onClose={handleCloseTicket} />
      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete event"
        message={`Delete “${pendingDelete?.title ?? ''}”? This removes it from the shared catalog.`}
        confirmLabel="Delete"
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleDeleteConfirm}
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
