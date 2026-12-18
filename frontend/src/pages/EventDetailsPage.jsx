import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { buildEventDetails, getRelatedEvents } from '../data/eventDetails.js'
import { useAppData } from '../context/AppDataContext.jsx'
import { fetchEventById } from '../services/eventsApi.js'
import { formatCurrency, shiftClockTime, toIsoClock } from '../utils/formatters.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import Footer from '../components/Footer.jsx'
import TicketTierCard from '../components/TicketTierCard.jsx'
import RelatedEventCard from '../components/RelatedEventCard.jsx'
import VenueMap from '../components/VenueMap.jsx'
import EventDetailsSkeleton from '../components/EventDetailsSkeleton.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { MaterialIcon } from '../components/Icon.jsx'

const DEFAULT_QUANTITIES = { tier1: 0, tier2: 0, tier3: 0 }

const ticketStorageKey = (id) => `entrada-tickets-v2-${id}`

const TABS = [
  { id: 'about', label: 'About the Event' },
  { id: 'venue', label: 'Venue & Seating Plan' },
  { id: 'rules', label: 'Rules & Regulations' },
]

const RULES = [
  {
    icon: 'block',
    tone: 'bg-red-50 text-red-700',
    title: 'No Refund or Exchange Policy',
    text: 'Tickets are strictly non-refundable and cannot be rescheduled once purchased, except in the rare event of official show cancellation by the organizer.',
  },
  {
    icon: 'qr_code_scanner',
    tone: 'bg-white text-slate-800 shadow-sm',
    title: 'Digital QR Code Check-in',
    text: 'Each attendee must present their unique e-ticket with readable QR code directly from their phone screen. Printed physical vouchers are also accepted.',
  },
  {
    icon: 'no_photography',
    tone: 'bg-white text-slate-800 shadow-sm',
    title: 'Flash Photography & Audio Recording',
    text: 'Professional DSLR cameras and continuous video recording are strictly prohibited during the performance to respect the performers’ original material.',
  },
  {
    icon: 'schedule',
    tone: 'bg-white text-slate-800 shadow-sm',
    title: 'Late Comers Policy',
    text: 'Doors shut promptly at the scheduled start time. Late arrivals will be held in the outer lobby until a suitable interval to avoid disrupting the performance.',
  },
]

const performerTones = {
  amber: 'text-amber-700',
  emerald: 'text-emerald-700',
  slate: 'text-slate-700',
}

export default function EventDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    activeUser,
    events,
    deletedEventIds,
    getEventById,
    savedEvents,
    attendingEvents,
    toggleSavedEvent,
    toggleAttendingEvent,
    deleteEvent,
    showToast,
  } = useAppData()

  const [fetchedEvent, setFetchedEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('about')
  const [shared, setShared] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [quantities, setQuantities] = useLocalStorage(
    ticketStorageKey(id),
    DEFAULT_QUANTITIES,
  )
  const tabRefs = useRef({})

  const loadEvent = useCallback(
    async (signal) => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchEventById(id, { signal })
        if (!signal?.aborted) {
          setFetchedEvent(data)
        }
      } catch (err) {
        if (err.name === 'AbortError' || signal?.aborted) return
        setError(err.message || 'Could not load event details.')
      } finally {
        if (!signal?.aborted) {
          setLoading(false)
        }
      }
    },
    [id],
  )

  useEffect(() => {
    const controller = new AbortController()
    loadEvent(controller.signal)
    return () => controller.abort()
  }, [loadEvent])

  useEffect(() => {
    setActiveTab('about')
    try {
      const stored = window.localStorage.getItem(ticketStorageKey(id))
      setQuantities(stored ? JSON.parse(stored) : DEFAULT_QUANTITIES)
    } catch {
      setQuantities(DEFAULT_QUANTITIES)
    }
  }, [id, setQuantities])

  const isDeleted = deletedEventIds.includes(String(id))
  const cachedEvent = isDeleted ? null : getEventById(id)
  const event = useMemo(() => {
    if (isDeleted) return null
    if (!fetchedEvent) return cachedEvent || null
    return { ...fetchedEvent, image: cachedEvent?.image || fetchedEvent.image }
  }, [cachedEvent, fetchedEvent, isDeleted])
  const details = useMemo(() => (event ? buildEventDetails(event) : null), [event])
  const relatedEvents = useMemo(
    () => (event ? getRelatedEvents(event, events) : []),
    [event, events],
  )

  const isSaved = useMemo(
    () => savedEvents.some((item) => String(item.eventId) === String(id)),
    [savedEvents, id],
  )
  const isAttending = useMemo(
    () => attendingEvents.some((item) => String(item.eventId) === String(id)),
    [attendingEvents, id],
  )

  const handleQuantityChange = useCallback(
    (tierId, step) => {
      setQuantities((current) => ({
        ...current,
        [tierId]: Math.max(0, Math.min(10, (current[tierId] ?? 0) + step)),
      }))
    },
    [setQuantities],
  )

  const handleShare = useCallback(async () => {
    if (!event) return
    try {
      if (navigator.share) {
        await navigator.share({ title: event.title, url: window.location.href })
      } else {
        await navigator.clipboard.writeText(window.location.href)
      }
      setShared(true)
      showToast('Event link copied to clipboard.', 'success')
      window.setTimeout(() => setShared(false), 2000)
    } catch {
      return
    }
  }, [event, showToast])

  const handleToggleSaved = async () => {
    if (!event) return
    if (!activeUser) {
      showToast('Please sign in to save events to your itinerary.', 'info')
      navigate('/login', { state: { from: location } })
      return
    }
    try {
      const saved = await toggleSavedEvent(event)
      showToast(
        saved
          ? `Saved "${event.title}" to your itinerary.`
          : `Removed "${event.title}" from your itinerary.`,
        'success',
      )
    } catch (err) {
      showToast(err.message || 'Could not update saved itinerary.', 'error')
    }
  }

  const handleToggleAttending = async () => {
    if (!event) return
    if (!activeUser) {
      showToast('Please sign in to mark yourself as attending.', 'info')
      navigate('/login', { state: { from: location } })
      return
    }
    try {
      const attending = await toggleAttendingEvent(event)
      showToast(
        attending
          ? `Marked as attending "${event.title}".`
          : `Removed attending status for "${event.title}".`,
        'success',
      )
    } catch (err) {
      showToast(err.message || 'Could not update attending status.', 'error')
    }
  }

  const handleDeleteConfirm = async () => {
    if (!event) return
    setDeleting(true)
    const ok = await deleteEvent(event.id)
    setDeleting(false)
    if (ok) {
      setDeleteModalOpen(false)
      navigate('/events')
    }
  }

  const handleTabKeyDown = (eventKey, currentIndex) => {
    let nextIndex = null
    if (eventKey.key === 'ArrowRight') nextIndex = (currentIndex + 1) % TABS.length
    else if (eventKey.key === 'ArrowLeft')
      nextIndex = (currentIndex - 1 + TABS.length) % TABS.length
    else if (eventKey.key === 'Home') nextIndex = 0
    else if (eventKey.key === 'End') nextIndex = TABS.length - 1

    if (nextIndex !== null) {
      eventKey.preventDefault()
      const nextTab = TABS[nextIndex]
      setActiveTab(nextTab.id)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <main id="main-content">
          <EventDetailsSkeleton />
        </main>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <ErrorAlert
            title="Could not load event details"
            message={error}
            onRetry={() => loadEvent()}
          />
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-slate-900"
          >
            <MaterialIcon name="arrow_back" className="text-lg" />
            Back to all events
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  if (!event || !details) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center font-sans">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
          Event not found
        </p>
        <h1 className="mt-2 text-3xl font-black text-slate-900">
          This event is no longer available
        </h1>
        <Link
          to="/events"
          className="mt-8 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
        >
          Browse all events
        </Link>
      </div>
    )
  }

  const selectedTickets = details.tiers
    .map((tier) => ({ ...tier, quantity: quantities[tier.id] ?? 0 }))
    .filter((tier) => tier.quantity > 0)
  const ticketCount = selectedTickets.reduce((sum, tier) => sum + tier.quantity, 0)
  const subtotal = selectedTickets.reduce(
    (sum, tier) => sum + tier.price * tier.quantity,
    0,
  )
  const fee = Math.round(subtotal * 0.04)
  const total = subtotal + fee

  const scrollToTickets = () => {
    document
      .getElementById('ticket-tiers')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const showVenueMap = () => {
    setActiveTab('venue')
    window.setTimeout(() => {
      document
        .getElementById('venue-map')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 0)
  }

  const compactDate = event.dateISO.replace(/-/g, '')
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title,
  )}&dates=${compactDate}T${toIsoClock(event.time)}/${compactDate}T${toIsoClock(
    shiftClockTime(event.time, 2),
  )}&details=${encodeURIComponent(details.description)}&location=${encodeURIComponent(event.venue)}`

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="min-w-0">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <li>
                  <Link
                    to="/"
                    className="flex items-center gap-1 hover:text-slate-900"
                  >
                    <MaterialIcon name="home" className="text-base" />
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-slate-400">
                  /
                </li>
                <li>
                  <Link to="/events" className="hover:text-slate-900">
                    {details.categoryLabel}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-slate-400">
                  /
                </li>
                <li>
                  <span aria-current="page" className="font-semibold text-slate-900">
                    {event.title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <p className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-600 motion-reduce:animate-none"
                  aria-hidden="true"
                ></span>
                Online Ticketing Active
              </p>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share this event"
                className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <MaterialIcon name="share" className="text-lg" />
                <span className="hidden sm:inline">
                  {shared ? 'Copied!' : 'Share'}
                </span>
              </button>
              {activeUser?.role === 'admin' && (
                <>
                  <Link
                    to={`/events/${event.id}/edit`}
                    aria-label={`Edit ${event.title}`}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <MaterialIcon name="edit" className="text-sm" />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteModalOpen(true)}
                    aria-label={`Delete ${event.title}`}
                    className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    <MaterialIcon name="delete" className="text-sm" />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <section
          aria-labelledby="event-title"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
        >
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
            <div className="relative min-h-[360px] overflow-hidden bg-slate-900 lg:col-span-5 lg:min-h-[520px]">
              <img
                src={event.image}
                alt={event.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/10"></div>
              <div className="absolute inset-x-5 bottom-6 text-white sm:inset-x-6">
                <p className="mt-1 text-xl font-extrabold leading-tight">
                  {details.heroSubtitle}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-100">
                  <MaterialIcon name="timer" className="text-base text-amber-300" />
                  <span>{details.showNote}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>{details.secondaryNote}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <p className="rounded-full bg-slate-100 px-3.5 py-1 text-sm font-medium text-slate-800">
                    {event.badge}
                  </p>
                  <p className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    <MaterialIcon
                      name="verified"
                      className="text-base text-emerald-600"
                    />
                    Organized by {details.organizer}
                  </p>
                </div>

                <h1
                  id="event-title"
                  className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
                >
                  {event.title}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                  {details.description}
                </p>

                <div className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-amber-700 shadow-sm"
                      aria-hidden="true"
                    >
                      <MaterialIcon name="calendar_today" className="text-xl" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                        Date &amp; Schedule
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {details.eventDateLabel}
                      </p>
                      <p className="text-sm text-slate-600">
                        {details.eventTimeLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-emerald-700 shadow-sm"
                      aria-hidden="true"
                    >
                      <MaterialIcon name="location_on" className="text-xl" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                        Venue Location
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {details.venueHeading}
                      </p>
                      <button
                        type="button"
                        onClick={showVenueMap}
                        className="text-sm font-medium text-amber-700 underline hover:text-slate-900"
                      >
                        {details.venueAreaLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-5">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Official Ticket Pricing
                    </p>
                    <p className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-slate-900">
                        {details.priceRangeLabel}
                      </span>
                      <span className="text-sm text-slate-600">/ person</span>
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <MaterialIcon name="check_circle" className="text-base" />
                      Instant Digital E-Ticket delivery via SMS &amp; Email
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToTickets}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm hover:bg-amber-300"
                    >
                      <MaterialIcon name="confirmation_number" className="text-xl" />
                      Select Tickets
                    </button>
                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener"
                      aria-label="Add this event to Google Calendar (opens in a new tab)"
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-slate-900 shadow-sm hover:bg-slate-100"
                    >
                      <MaterialIcon name="event_available" className="text-xl" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-3">
                  <button
                    type="button"
                    onClick={handleToggleSaved}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                      isSaved
                        ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-400'
                        : 'bg-white text-slate-700 shadow-sm hover:bg-slate-100'
                    }`}
                  >
                    <MaterialIcon
                      name={isSaved ? 'bookmark' : 'bookmark_border'}
                      className="text-base"
                    />
                    {isSaved ? 'Saved to Itinerary' : 'Save to Itinerary'}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleAttending}
                    aria-pressed={isAttending}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                      isAttending
                        ? 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-500'
                        : 'bg-white text-slate-700 shadow-sm hover:bg-slate-100'
                    }`}
                  >
                    <MaterialIcon
                      name={isAttending ? 'check_circle' : 'how_to_reg'}
                      className="text-base"
                    />
                    {isAttending ? 'Attending' : 'Mark as Attending'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="ticket-tiers"
          aria-labelledby="ticket-heading"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Reservation Step 1 of 2
              </p>
              <h2
                id="ticket-heading"
                className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl"
              >
                Select Ticket Tiers
              </h2>
            </div>
            <p className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm sm:flex">
              <MaterialIcon
                name="verified_user"
                className="text-lg text-emerald-600"
              />
              SSL Encrypted Checkout
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              {details.tiers.map((tier) => (
                <TicketTierCard
                  key={tier.id}
                  tier={tier}
                  quantity={quantities[tier.id] ?? 0}
                  onChange={handleQuantityChange}
                />
              ))}
            </div>

            <aside
              aria-labelledby="summary-heading"
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <h2
                    id="summary-heading"
                    className="text-lg font-extrabold text-slate-900"
                  >
                    Order Summary
                  </h2>
                  <p className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {ticketCount} {ticketCount === 1 ? 'Ticket' : 'Tickets'}
                  </p>
                </div>

                <div
                  hidden={ticketCount > 0}
                  className="flex flex-col items-center justify-center py-8 text-center text-slate-600"
                >
                  <MaterialIcon
                    name="shopping_bag"
                    className="mb-2 text-4xl text-slate-400"
                  />
                  <p className="font-medium text-slate-900">
                    No tickets selected yet
                  </p>
                  <p className="mt-1 max-w-xs text-sm">
                    Use the ticket counters on the left to begin your checkout.
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-b border-slate-200 py-4">
                  {selectedTickets.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="font-semibold text-slate-900">
                        {tier.quantity} &times; {tier.name}
                      </span>
                      <span className="font-bold text-slate-900">
                        {formatCurrency(tier.price * tier.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5 py-4">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Tickets Subtotal</span>
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      Processing &amp; Service Fee
                      <MaterialIcon name="info" className="text-sm text-slate-600" />
                      <span className="sr-only">
                        Fixed ticketing platform transaction fee
                      </span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(fee)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-slate-200 pt-3">
                    <div>
                      <p className="text-lg font-black text-slate-900">
                        Total Amount
                      </p>
                      <p className="text-xs text-slate-600">
                        Guaranteed price inclusive of all taxes
                      </p>
                    </div>
                    <p className="text-2xl font-black text-slate-900">
                      {formatCurrency(total)}
                    </p>
                  </div>
                </div>

                {ticketCount > 0 ? (
                  <Link
                    to="/checkout"
                    state={{
                      event: {
                        id: event.id,
                        title: event.title,
                        image: event.image,
                        venue: event.venue,
                        dateISO: event.dateISO,
                      },
                      items: selectedTickets,
                      subtotal,
                      fee,
                      total,
                    }}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-4 text-sm font-extrabold text-slate-950 shadow-sm hover:bg-amber-300"
                  >
                    <span>{`Proceed with ${ticketCount} ${ticketCount === 1 ? 'Ticket' : 'Tickets'} • ${formatCurrency(total)}`}</span>
                    <MaterialIcon name="arrow_forward" className="text-xl" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-4 text-sm font-extrabold text-slate-950 shadow-sm opacity-50"
                  >
                    Select tickets to continue
                    <MaterialIcon name="arrow_forward" className="text-xl" />
                  </button>
                )}

                <p className="mt-3 flex items-start gap-3 rounded-xl bg-slate-50 p-3.5">
                  <MaterialIcon
                    name="verified"
                    className="text-2xl text-emerald-700"
                  />
                  <span>
                    <span className="block text-xs font-bold text-slate-900">
                      100% Guaranteed Official Tickets
                    </span>
                    <span className="block text-xs text-slate-600">
                      Authentic barcode delivered directly from the organizer.
                    </span>
                  </span>
                </p>

                <p className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="lock" className="text-base" />
                    256-Bit SSL
                  </span>
                  <span aria-hidden="true">&bull;</span>
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="credit_card" className="text-base" />
                    All Major Cards &amp; Meeza
                  </span>
                </p>

                <p className="sr-only" aria-live="polite">
                  {ticketCount} tickets selected, total {formatCurrency(total)}
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section
          aria-labelledby="info-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <h2 id="info-heading" className="sr-only">
              Event information
            </h2>

            <div
              role="tablist"
              aria-label="Event information"
              className="mb-8 flex items-center gap-3 overflow-x-auto pb-2"
            >
              {TABS.map((tab, index) => (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(eventKey) => handleTabKeyDown(eventKey, index)}
                  className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id="panel-about"
              aria-labelledby="tab-about"
              tabIndex={0}
              hidden={activeTab !== 'about'}
            >
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {details.aboutHeading}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {details.longDescription}
                  </p>
                  {details.extraParagraph && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {details.extraParagraph}
                    </p>
                  )}

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {details.performers.map((performer) => (
                      <div
                        key={performer.name}
                        className="rounded-xl bg-slate-50 p-4"
                      >
                        <MaterialIcon
                          name={performer.icon}
                          className={`text-3xl ${performerTones[performer.tone] ?? 'text-slate-700'}`}
                        />
                        <h4 className="mt-2 text-base font-bold text-slate-900">
                          {performer.name}
                        </h4>
                        <p className="text-sm text-slate-600">{performer.role}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-6 lg:col-span-4">
                  <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <MaterialIcon name="info" className="text-amber-700" />
                    Quick Event Facts
                  </h4>
                  <dl className="mt-4 divide-y divide-slate-200 text-sm">
                    {details.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex justify-between gap-3 py-2"
                      >
                        <dt className="text-slate-600">{fact.label}</dt>
                        <dd
                          className={`font-semibold ${fact.emphasis ? 'text-orange-700' : 'text-slate-900'}`}
                        >
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div
              role="tabpanel"
              id="panel-venue"
              aria-labelledby="tab-venue"
              tabIndex={0}
              hidden={activeTab !== 'venue'}
            >
              <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {details.venueTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {details.venueDescription}
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl bg-slate-900 p-6 text-white sm:p-10">
                <div className="mx-auto flex max-w-xl flex-col items-center">
                  <p className="w-3/4 rounded-xl bg-amber-400 py-3 text-center text-base font-black uppercase tracking-widest text-slate-950 shadow-lg">
                    Main Stage
                  </p>

                  {details.tiers[2] && (
                    <div className="mt-8 w-full rounded-xl bg-amber-400/20 p-4 text-center">
                      <p className="text-xs font-bold uppercase tracking-wide text-amber-200">
                        {details.tiers[2].name} (Tier 3)
                      </p>
                      <div
                        className="mt-2 flex justify-center gap-2"
                        aria-hidden="true"
                      >
                        {Array.from({ length: 7 }, (_, index) => (
                          <span
                            key={index}
                            className="h-3 w-3 rounded-full bg-amber-300"
                          ></span>
                        ))}
                      </div>
                    </div>
                  )}

                  {details.tiers[1] && (
                    <div className="mt-4 w-full rounded-xl bg-slate-700/60 p-4 text-center">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-100">
                        {details.tiers[1].name} (Tier 2)
                      </p>
                      <div
                        className="mx-auto mt-2 grid max-w-xs grid-cols-8 gap-1.5"
                        aria-hidden="true"
                      >
                        {Array.from({ length: 16 }, (_, index) => (
                          <span
                            key={index}
                            className="h-2 rounded bg-slate-300"
                          ></span>
                        ))}
                      </div>
                    </div>
                  )}

                  {details.tiers[0] && (
                    <div className="mt-4 w-full rounded-xl bg-slate-700/40 p-4 text-center">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-100">
                        {details.tiers[0].name} (Tier 1)
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Elevated rear standing platform &bull; Unrestricted sightline
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex w-full flex-wrap justify-between gap-3 border-t border-slate-700 pt-4 text-sm text-slate-300">
                    <p className="flex items-center gap-1">
                      <MaterialIcon name="door_front" className="text-lg" />
                      Gate A (VIP Fast Track)
                    </p>
                    <p className="flex items-center gap-1">
                      <MaterialIcon name="door_back" className="text-lg" />
                      Gate B &amp; C (General Entrance)
                    </p>
                  </div>
                </div>
              </div>

              <div id="venue-map" className="mt-6 scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold text-slate-900">
                    {details.venueHeading} Location
                  </h4>
                  <p className="text-sm text-slate-600">{details.venueAreaLabel}</p>
                </div>

                <VenueMap venue={event.venue} name={details.venueHeading} />
              </div>
            </div>

            <div
              role="tabpanel"
              id="panel-rules"
              aria-labelledby="tab-rules"
              tabIndex={0}
              hidden={activeTab !== 'rules'}
            >
              <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Venue Policies &amp; Admission Guidelines
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {details.rulesDescription}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {RULES.map((rule) => (
                  <div
                    key={rule.title}
                    className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${rule.tone}`}
                      aria-hidden="true"
                    >
                      <MaterialIcon name={rule.icon} className="text-xl" />
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900">{rule.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {rule.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="related-heading"
          className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Curated Entertainment
              </p>
              <h2
                id="related-heading"
                className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl"
              >
                You May Also Like
              </h2>
            </div>
            <Link
              to="/events"
              className="flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-amber-700"
            >
              View all live events
              <MaterialIcon name="chevron_right" className="text-lg" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedEvents.map((relatedEvent) => (
              <RelatedEventCard key={relatedEvent.id} event={relatedEvent} />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <ConfirmModal
        open={deleteModalOpen}
        title="Delete Event?"
        message={`Are you sure you want to remove "${event.title}" from the live catalog? This action cannot be undone.`}
        confirmLabel="Delete Event"
        busy={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  )
}
