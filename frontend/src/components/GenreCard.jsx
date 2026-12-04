import { MaterialIcon } from './Icon.jsx'

export default function GenreCard({ genre, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(genre.filter)}
      className="group flex flex-col items-center rounded-2xl bg-slate-100 px-4 py-6 text-center hover:bg-amber-400"
    >
      <MaterialIcon
        name={genre.icon}
        className="text-3xl text-slate-900 transition-transform group-hover:scale-110"
      />
      <span className="mt-3 text-base font-bold text-slate-900">{genre.label}</span>
      <span className="text-xs text-slate-600">{genre.count}</span>
    </button>
  )
}
