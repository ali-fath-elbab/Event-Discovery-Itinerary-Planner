export default function BookingCard({
  booking,
  onViewTicket,
  onAddToItinerary,
  onDownloadInvoice,
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-sm transition-shadow hover:shadow-md lg:flex-row">
      <div className="absolute bottom-0 left-0 top-0 w-1.5 bg-amber-400" />
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-slate-900 pl-1.5 lg:h-auto lg:w-64">
        <img
          src={booking.image}
          alt={booking.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-3 rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
          ◷ &nbsp;{booking.shortDate}
        </div>
      </div>
      <div className="flex-1 p-5 lg:p-6">
        <div className="mb-2 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {booking.status}
          </span>
          <span className="text-xs font-medium text-gray-400">
            · Booking #{booking.id}
          </span>
        </div>
        <h3 className="mb-1.5 text-lg font-bold text-slate-950">{booking.title}</h3>
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500">
          <span>
            ◷ {booking.date} · {booking.time}
          </span>
          <span>⌖ {booking.venue}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-gray-100 bg-gray-50/80 p-3 text-xs sm:grid-cols-3">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Ticket Tier
            </span>
            <span className="mt-0.5 block font-bold text-slate-900">
              {booking.tier}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              {booking.allocationLabel}
            </span>
            <span className="mt-0.5 block font-bold text-slate-900">
              {booking.allocation}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Total Paid
            </span>
            <span className="mt-0.5 block font-bold text-slate-900">
              EGP {booking.total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      <div className="flex min-w-[200px] shrink-0 flex-col justify-center gap-2.5 border-gray-100 bg-gray-50/40 p-5 lg:border-l lg:bg-transparent lg:p-6">
        <button
          type="button"
          onClick={() => onViewTicket(booking)}
          className="w-full rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-500"
        >
          ▣ &nbsp; {booking.action}
        </button>
        <button
          type="button"
          onClick={() => onAddToItinerary(booking)}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-gray-50"
        >
          ⊕ &nbsp; Add to Itinerary
        </button>
        <button
          type="button"
          onClick={() => onDownloadInvoice(booking)}
          className="w-full py-1 text-center text-xs font-semibold text-gray-500 transition hover:text-slate-900"
        >
          ⇩ &nbsp; Download Invoice
        </button>
      </div>
    </article>
  )
}
