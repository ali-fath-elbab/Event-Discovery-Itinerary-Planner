import { MaterialIcon } from './Icon.jsx'

export default function EmptyState({ onReset }) {
  return (
    <div className="mt-8 flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-4 py-16 text-center shadow-sm">
      <span
        className="grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-600"
        aria-hidden="true"
      >
        <MaterialIcon name="search_off" className="text-3xl" />
      </span>
      <h2 className="mt-4 text-xl font-bold text-slate-900">
        No matching events found
      </h2>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        We could not find events matching your filters. Try a different keyword or
        clear the filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
      >
        Reset All Filters
      </button>
    </div>
  )
}
