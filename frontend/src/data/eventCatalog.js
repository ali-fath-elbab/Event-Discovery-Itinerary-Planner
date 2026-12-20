import { searchableEvents } from './events.js'
import { formatEventDate, formatPriceRange } from '../utils/formatters.js'

export const DEFAULT_EVENT_IMAGE =
  `${import.meta.env?.BASE_URL ?? "/"}assets/event-preview.jpg`
export const publicSeedEvents = searchableEvents.slice(0, 12)
const categoryLabels = {
  concert: 'Concerts',
  comedy: 'Comedy',
  festival: 'Festivals',
  theatre: 'Art & Theatre',
  nightlife: 'Nightlife',
  sports: 'Sports',
}

export function normalizeEvent(event, imageUrl = '') {
  const prices = (event.ticketTiers || [])
    .map((tier) => Number(tier.price))
    .filter(Number.isFinite)
  const minPrice = prices.length ? Math.min(...prices) : Number(event.price || 0)
  const maxPrice = prices.length ? Math.max(...prices) : minPrice
  const title = event.eventTitle || event.title || 'Untitled Event'
  const category = categoryLabels[event.category] || event.category || 'Concerts'
  const dateISO = event.eventDate || event.dateISO || '2099-12-31'
  const time = event.eventStart || event.time || '08:00 PM'
  const venue = event.venue || 'Cairo venue'
  return {
    ...event,
    id: String(event.id),
    title,
    image: imageUrl || event.image || DEFAULT_EVENT_IMAGE,
    alt: title,
    badge: category,
    badgeTone: 'light',
    dateISO,
    time,
    dateLabel: event.dateLabel || formatEventDate(dateISO, time),
    venue,
    venueFilter: venue,
    category,
    price: minPrice,
    priceLabel: event.priceLabel || 'Tickets from',
    priceValue: event.priceValue || formatPriceRange(minPrice, maxPrice),
    searchText: `${title} ${venue} ${category} ${event.tagline || ''}`.toLowerCase(),
    cta: 'Book Now',
  }
}

export function getStaticEventCatalog() {
  return publicSeedEvents
}

