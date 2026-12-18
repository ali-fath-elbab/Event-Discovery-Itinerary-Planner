import { MaterialIcon } from './Icon.jsx'

const toneClasses = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-red-200 bg-red-50 text-red-900',
  info: 'border-slate-200 bg-slate-900 text-white',
}

const iconNames = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
}

export default function Toast({ toast, onDismiss }) {
  if (!toast?.message) return null

  const type = toast.type || 'info'

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-[90] flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-xl transition-all ${toneClasses[type] ?? toneClasses.info}`}
    >
      <MaterialIcon name={iconNames[type] ?? 'info'} className="text-xl shrink-0" />
      <p className="flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-full opacity-75 hover:bg-black/10 hover:opacity-100"
      >
        <MaterialIcon name="close" className="text-base" />
      </button>
    </div>
  )
}
