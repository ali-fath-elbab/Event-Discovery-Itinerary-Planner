import { memo } from 'react'
import { Link } from 'react-router-dom'
import { formatEventDate } from '../utils/formatters.js'
import { MaterialIcon } from './Icon.jsx'

function EventCard({ event, viewMode = 'grid', isSaved = false, onToggleSave }) {
  const isList = viewMode === 'list'
  const hasSeparateUnit = !event.priceValue.startsWith('EGP')
  const dateLabel = event.dateLabel ?? formatEventDate(event.dateISO, event.time)

  return (
    <article
      data-event
      data-category={event.category}
      data-venue={event.venueFilter}
      data-price={event.price}
      data-date={event.dateISO}
      className={`group flex overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md ${
        isList ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      <div
        data-media
        className={`relative overflow-hidden bg-slate-900 ${
          isList ? 'aspect-[4/3] w-full shrink-0 sm:w-56' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={event.image}
          alt={event.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <p
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
            event.badgeTone === 'amber'
              ? 'bg-amber-400 text-slate-950'
              : 'bg-white/95 text-slate-900'
          }`}
        >
          {event.badge}
        </p>
        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(event)}
            aria-label={
              isSaved
                ? `Remove ${event.title} from itinerary`
                : `Save ${event.title} to itinerary`
            }
            aria-pressed={isSaved}
            className={`absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full shadow-sm transition ${
              isSaved
                ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                : 'bg-white/95 text-slate-800 hover:bg-white'
            }`}
          >
            <MaterialIcon
              name={isSaved ? 'bookmark' : 'bookmark_border'}
              className="text-lg"
            />
          </button>
        )}
        <p className="absolute bottom-3 left-3 rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-medium text-white">
          {dateLabel}
        </p>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <Link
            to={`/events/${event.id}`}
            className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-amber-700"
          >
            {event.title}
          </Link>
          <p className="mt-1 flex items-center gap-1 truncate text-sm text-slate-600">
            <MaterialIcon name="location_on" className="text-base" />
            <span>{event.venue}</span>
          </p>
        </div>
        <div className="flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <p className="min-w-0">
            <span className="block text-xs text-slate-600">{event.priceLabel}</span>
            <span className="mt-0.5 flex items-start gap-1.5 font-bold text-slate-900">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              ></span>
              <span
                className={hasSeparateUnit ? 'text-sm leading-tight' : 'text-sm'}
              >
                {event.priceValue}
                {hasSeparateUnit && (
                  <span className="text-xs font-normal text-slate-600"> EGP</span>
                )}
              </span>
            </span>
          </p>
          <Link
            to={`/events/${event.id}`}
            aria-label={`Book a pass for ${event.title}`}
            className="shrink-0 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            {event.cta}
          </Link>
        </div>
      </div>
    </article>
  )
}

export default memo(EventCard)
