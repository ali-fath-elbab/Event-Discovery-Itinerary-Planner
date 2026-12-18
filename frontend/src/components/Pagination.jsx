import { formatShowingRange } from '../utils/formatters.js'
import { MaterialIcon } from './Icon.jsx'

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  start,
  end,
  total,
}) {
  const windowSize = Math.min(4, totalPages)
  const startPage = Math.max(1, Math.min(page - 1, totalPages - windowSize + 1))
  const visiblePages = Array.from(
    { length: windowSize },
    (_, index) => startPage + index,
  )

  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-sm text-slate-600">
        {formatShowingRange(start, end, total)}
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 shadow-sm disabled:opacity-40"
        >
          <MaterialIcon name="chevron_left" className="text-xl" />
        </button>

        {visiblePages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
            aria-current={page === pageNumber ? 'page' : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full text-sm shadow-sm ${
              page === pageNumber
                ? 'bg-amber-400 font-bold text-slate-950'
                : 'bg-white font-semibold text-slate-900 hover:bg-slate-100'
            }`}
          >
            {pageNumber}
          </button>
        ))}

        {totalPages > 3 && (
          <span className="px-2 text-slate-600" aria-hidden="true">
            ...
          </span>
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(page + 1, totalPages))}
          disabled={page === totalPages}
          aria-label="Next page"
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-900 shadow-sm hover:bg-slate-100 disabled:opacity-40"
        >
          <MaterialIcon name="chevron_right" className="text-xl" />
        </button>
      </nav>
    </div>
  )
}
