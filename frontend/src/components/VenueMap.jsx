import { MaterialIcon } from './Icon.jsx'

export default function VenueMap({ venue, name }) {
  const query = encodeURIComponent(venue)

  return (
    <div className="relative mt-3 h-72 overflow-hidden rounded-2xl bg-slate-900">
      <iframe
        title={`Interactive map for ${name}`}
        src={`https://www.google.com/maps?q=${query}&z=15&output=embed`}
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="absolute bottom-4 left-4 right-4 flex max-w-md flex-wrap items-center justify-between gap-4 rounded-xl bg-white/95 p-4 shadow-lg backdrop-blur sm:right-auto">
        <div className="flex items-center gap-3">
          <MaterialIcon name="theater_comedy" className="text-3xl text-amber-700" />
          <div>
            <p className="font-bold text-slate-900">{name}</p>
            <p className="text-sm text-slate-600">{venue}</p>
          </div>
        </div>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
          target="_blank"
          rel="noopener"
          className="flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
        >
          Directions
          <MaterialIcon name="open_in_new" className="text-sm" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
