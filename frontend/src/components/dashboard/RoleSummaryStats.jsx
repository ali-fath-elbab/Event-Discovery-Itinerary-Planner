function StatCard({ icon, label, value, detail, detailClass = 'text-slate-600' }) {
  const numericValue = Number(value)
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/60 bg-amber-50 text-xs text-amber-600">
          {icon}
        </span>
      </div>
      <div className="my-3 flex items-baseline gap-1">
        <span className="text-3xl font-extrabold tracking-tight text-slate-950">
          {(Number.isFinite(numericValue) ? numericValue : 0).toLocaleString()}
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

export default function RoleSummaryStats({
  stats = [],
  extraCard = null,
  loading = false,
}) {
  const cards = extraCard ? [...stats, extraCard] : stats
  return (
    <section aria-label="Account Overview Statistics" aria-busy={loading}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? cards.map((card) => (
              <article
                key={card.label}
                aria-hidden="true"
                className="animate-pulse rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="my-4 h-8 w-16 rounded bg-slate-200" />
                <div className="h-3 w-32 rounded bg-slate-100" />
              </article>
            ))
          : cards.map((card) => <StatCard key={card.label} {...card} />)}
      </div>
    </section>
  )
}
