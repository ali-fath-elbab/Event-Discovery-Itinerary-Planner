export default function EventCardSkeleton({ viewMode = 'grid' }) {
  const isList = viewMode === 'list'

  return (
    <div
      aria-hidden="true"
      className={`flex animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${
        isList ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      <div
        className={`bg-slate-200 ${
          isList ? 'aspect-[4/3] w-full shrink-0 sm:w-56' : 'aspect-[4/3]'
        }`}
      />
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2.5">
          <div className="h-4 w-3/4 rounded-full bg-slate-200" />
          <div className="h-3 w-1/2 rounded-full bg-slate-100" />
        </div>
        <div className="flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="space-y-1.5">
            <div className="h-2.5 w-16 rounded-full bg-slate-100" />
            <div className="h-4 w-24 rounded-full bg-slate-200" />
          </div>
          <div className="h-8 w-20 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  )
}
