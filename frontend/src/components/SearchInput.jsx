import { MaterialIcon } from './Icon.jsx'

export default function SearchInput({ value, onChange, id = 'event-search' }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        Search by event, artist, or venue
      </label>
      <MaterialIcon
        name="search"
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-500"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by event, artist, or venue..."
        className="w-full rounded-full border-0 bg-white py-3.5 pl-12 pr-11 text-sm text-slate-900 shadow-sm placeholder:text-slate-600"
      />
      <button
        type="button"
        onClick={() => onChange('')}
        hidden={!value}
        aria-label="Clear search"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900"
      >
        <MaterialIcon name="close" className="text-lg" />
      </button>
    </div>
  )
}
