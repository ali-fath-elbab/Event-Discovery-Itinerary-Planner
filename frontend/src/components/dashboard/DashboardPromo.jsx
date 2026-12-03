export default function DashboardPromo({ onAction }) {
  return (
    <section className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-gray-200/90 bg-white p-5 shadow-sm sm:flex-row sm:p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-200/70 bg-amber-50 text-lg text-amber-600">
          ▰
        </div>
        <div>
          <h3 className="text-base font-bold leading-snug text-slate-950">
            Need seamless transport or venue valet?
          </h3>
          <p className="text-xs font-medium text-gray-500">
            All VIP bookings include priority entrance and reserved parking access.
          </p>
        </div>
      </div>
      <div className="flex w-full shrink-0 items-center gap-3 sm:w-auto">
        <button
          type="button"
          onClick={() => onAction('Retail hub information is coming soon.')}
          className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm hover:bg-gray-50 sm:flex-none"
        >
          View ENTRADA Retail Hubs
        </button>
        <button
          type="button"
          onClick={() => onAction('Concierge support request noted.')}
          className="flex-1 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500 sm:flex-none"
        >
          Concierge Support
        </button>
      </div>
    </section>
  )
}
