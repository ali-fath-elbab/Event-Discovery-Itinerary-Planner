import { MaterialIcon } from './Icon.jsx'

export default function ErrorAlert({
  title = 'Something went wrong',
  message = 'Unable to load the requested data. Please try again.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="my-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-3">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-100 text-red-700"
          aria-hidden="true"
        >
          <MaterialIcon name="error_outline" className="text-2xl" />
        </span>
        <div>
          <h2 className="text-base font-bold">{title}</h2>
          <p className="mt-0.5 text-sm text-red-800">{message}</p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-800"
        >
          <MaterialIcon name="refresh" className="text-base" />
          Try Again
        </button>
      )}
    </div>
  )
}
