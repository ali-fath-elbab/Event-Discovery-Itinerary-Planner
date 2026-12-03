function StatCard({ icon, label, value, detail, detailClass = 'text-slate-600' }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/60 bg-amber-50 text-xs text-amber-600">
          {icon}
        </span>
      </div>
      <div className="my-3 flex items-baseline gap-1">
        {label === 'Total Ticket Spending' && (
          <span className="text-xs font-bold text-gray-400">EGP</span>
        )}
        <span className="text-3xl font-extrabold tracking-tight text-slate-950">
          {value.toLocaleString()}
        </span>
      </div>
      <div
        className={`flex items-center gap-1.5 text-[11px] font-medium ${detailClass}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span>{detail}</span>
      </div>
    </article>
  )
}

export default function DashboardStats({ bookings, savedEvents }) {
  const totalSpending = bookings.reduce((sum, booking) => sum + booking.total, 0)
  const upcomingThisMonth = bookings.filter((booking) =>
    booking.date.includes('Nov'),
  ).length

  return (
    <section aria-label="Account Overview Statistics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon="▣"
          label="Upcoming Events"
          value={bookings.length}
          detail={`Next: ${bookings[0].title} in 3 days`}
        />
        <StatCard
          icon="▮"
          label="Saved Events"
          value={savedEvents.length}
          detail="3 early-bird sales closing soon"
          detailClass="text-amber-700"
        />
        <StatCard
          icon="▱"
          label="Total Ticket Spending"
          value={totalSpending}
          detail="+14% vs last quarter"
          detailClass="text-emerald-600"
        />
        <StatCard
          icon="◷"
          label="Upcoming This Month"
          value={upcomingThisMonth}
          detail="November 2026 Season"
          detailClass="text-gray-500"
        />
      </div>
    </section>
  )
}
