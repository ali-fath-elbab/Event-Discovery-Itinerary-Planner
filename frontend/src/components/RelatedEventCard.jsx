import { Link } from 'react-router-dom'
import { formatEventDate } from '../utils/formatters.js'
import { MaterialIcon } from './Icon.jsx'

export default function RelatedEventCard({ event }) {
  const priceLabel = event.priceValue.startsWith('EGP')
    ? event.priceValue
    : `${event.priceValue} EGP`

  return (
    <Link
      to={`/events/${event.id}`}
      aria-label={`View details for ${event.title}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={event.image}
          alt={event.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <p className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900">
          {event.badge}
        </p>
        <p className="absolute bottom-3 right-3 rounded-full bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-white">
          {event.dateLabel ?? formatEventDate(event.dateISO, event.time)}
        </p>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700">
            {event.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <MaterialIcon
              name="location_on"
              className="text-base text-emerald-700"
            />
            {event.venue}
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
          <p>
            <span className="block text-xs text-slate-600">Starting from</span>
            <span className="block text-lg font-extrabold text-slate-900">
              {priceLabel}
            </span>
          </p>
          <span className="flex items-center gap-1 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-900 group-hover:bg-amber-400">
            Book Now
            <MaterialIcon name="chevron_right" className="text-base" />
          </span>
        </div>
      </div>
    </Link>
  )
}
