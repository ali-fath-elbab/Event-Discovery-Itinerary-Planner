export default function EventDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading event details"
      className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
        <div className="min-h-[360px] bg-slate-200 lg:col-span-5 lg:min-h-[520px]" />
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-24 rounded-full bg-slate-200" />
              <div className="h-6 w-40 rounded-full bg-slate-100" />
            </div>
            <div className="h-10 w-3/4 rounded-xl bg-slate-200" />
            <div className="h-4 w-full rounded-full bg-slate-100" />
            <div className="h-4 w-5/6 rounded-full bg-slate-100" />
            <div className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
              <div className="h-14 rounded-lg bg-slate-200/70" />
              <div className="h-14 rounded-lg bg-slate-200/70" />
            </div>
          </div>
          <div className="mt-6 h-20 rounded-2xl bg-slate-100" />
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="h-28 rounded-2xl bg-white border border-slate-200" />
          <div className="h-28 rounded-2xl bg-white border border-slate-200" />
          <div className="h-28 rounded-2xl bg-white border border-slate-200" />
        </div>
        <div className="h-72 rounded-2xl bg-white border border-slate-200 lg:col-span-5" />
      </div>
      <span className="sr-only">Loading event details…</span>
    </div>
  )
}
