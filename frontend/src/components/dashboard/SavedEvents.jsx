import { Link } from 'react-router-dom'

export default function SavedEvents({ events, onRemove }) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            Saved Events & Watchlist
          </h2>
          <p className="text-xs font-medium text-gray-400">
            Fast checkout items and price drop notifications
          </p>
        </div>
        <Link
          to="/events"
          className="text-xs font-bold text-slate-900 hover:text-amber-600"
        >
          Explore More Events →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <article
            key={event.id}
            className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl"
          >
            <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900">
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                {event.date}
              </span>
              <button
                type="button"
                onClick={() => onRemove(event.id)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-red-500 shadow-sm hover:bg-white"
                aria-label={`Remove ${event.title} from watchlist`}
              >
                ♥
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="mb-1 text-base font-bold leading-snug text-slate-950 group-hover:text-amber-500">
                  {event.title}
                </h3>
                <p className="mb-3 text-xs font-medium text-gray-500">
                  {event.venue}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <div>
                  <span className="block text-[10px] font-semibold text-gray-400">
                    Starting from
                  </span>
                  <span className="text-sm font-extrabold text-slate-950">
                    EGP {event.price.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onRemove(event.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-500"
                    title="Remove"
                  >
                    ×
                  </button>
                  <Link
                    to={`/events/${event.id}`}
                    className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {events.length === 0 && (
        <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
          Your watchlist is empty.
        </p>
      )}
    </section>
  )
}
