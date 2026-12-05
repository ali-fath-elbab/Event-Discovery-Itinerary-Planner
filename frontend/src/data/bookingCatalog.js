import { DEFAULT_EVENT_IMAGE } from './eventCatalog.js'

function formatBookingDate(dateISO, fallback) {
  if (!dateISO) return fallback || 'Date unavailable'
  const date = new Date(`${dateISO}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? fallback || 'Date unavailable'
    : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(
        date,
      )
}

export function formatBookingForDashboard(booking, events = []) {
  const eventId = booking.eventId ?? booking.event?.id
  const event = events.find((item) => String(item.id) === String(eventId))
  const eventSnapshot = booking.event || {}
  const items = Array.isArray(booking.items) ? booking.items : []
  const quantity =
    items.reduce((sum, item) => sum + Number(item.quantity || 0), 0) ||
    Number(booking.quantity || 1)
  const tier =
    items
      .map((item) => item.name)
      .filter(Boolean)
      .join(', ') ||
    booking.tier ||
    'Ticket tier unavailable'
  const seats = items
    .map((item) => item.seats)
    .filter(Boolean)
    .join(', ')
  const dateISO = event?.dateISO || eventSnapshot.dateISO
  const dateLabel = formatBookingDate(
    dateISO,
    booking.date || event?.dateLabel || eventSnapshot.dateLabel,
  )
  const venue =
    event?.venue || eventSnapshot.venue || booking.venue || 'Venue unavailable'
  const title =
    event?.title || eventSnapshot.title || booking.title || 'Event unavailable'
  const image = event?.image || eventSnapshot.image || DEFAULT_EVENT_IMAGE
  const total = Number(booking.totalPaid ?? booking.amountPaid ?? booking.total ?? 0)

  return {
    ...booking,
    eventId,
    title,
    image,
    date: dateLabel,
    shortDate: dateLabel,
    time: event?.time || eventSnapshot.time || booking.time || 'Time unavailable',
    venue,
    tier,
    quantity,
    allocationLabel: seats ? 'Seats Allocated' : 'Quantity',
    allocation: seats || `${quantity} ticket${quantity === 1 ? '' : 's'}`,
    total,
    status:
      booking.status === 'confirmed'
        ? 'Confirmed & E-ticket Issued'
        : booking.status || 'Confirmed & E-ticket Issued',
    action: booking.action || 'View E-Ticket (QR)',
  }
}
