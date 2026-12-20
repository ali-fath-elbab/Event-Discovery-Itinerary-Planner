
import { memo, useMemo } from 'react'

const colors = ['#F59E0B', '#10B981', '#06B6D4', '#8B5CF6', '#F97316', '#EC4899']

const EMPTY_DATA = []

function CategoryChart({
  data = EMPTY_DATA,
  title = 'Bookings by Category',
  description = 'Confirmed bookings grouped by event category',
  totalLabel = 'Bookings',
  emptyMessage = 'No qualifying bookings yet.',
  footer = 'Based on confirmed bookings in the selected account scope.',
  loading = false,
}) {
  const categories = useMemo(
    () =>
      data
        .map((item) => ({
          ...item,
          count:
            Number.isFinite(Number(item.count)) && Number(item.count) > 0
              ? Number(item.count)
              : 0,
        }))
        .filter((item) => item.count > 0),
    [data],
  )

  const total = useMemo(
    () => categories.reduce((sum, item) => sum + item.count, 0),
    [categories],
  )

  const radius = 60
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <section className="flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-950">{title}</h2>
        <p className="text-xs font-medium text-gray-400">{description}</p>
      </div>
      {loading ? (
        <div
          aria-hidden="true"
          className="min-h-[220px] animate-pulse rounded-2xl bg-slate-50 p-6"
        >
          <div className="h-full rounded-xl bg-slate-100" />
        </div>
      ) : total === 0 ? (
        <div className="flex min-h-[220px] items-center justify-center rounded-2xl bg-slate-50 text-sm font-medium text-gray-500">
          {emptyMessage}
        </div>
      ) : (
        <div className="my-auto grid grid-cols-1 items-center gap-6 py-2 sm:grid-cols-12">
          <div className="flex justify-center sm:col-span-6">
            <div className="relative h-44 w-44">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 160 160"
                role="img"
                aria-label={`${title} donut chart`}
              >
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="#F8FAFC"
                  strokeWidth="18"
                  fill="none"
                />
                {categories.map((category, index) => {
                  const dash = (category.count / total) * circumference
                  const circle = (
                    <circle
                      key={category.name}
                      cx="80"
                      cy="80"
                      r={radius}
                      stroke={category.color || colors[index % colors.length]}
                      strokeWidth="18"
                      fill="none"
                      strokeDasharray={`${dash} ${circumference - dash}`}
                      strokeDashoffset={-offset}
                      strokeLinecap="round"
                    />
                  )
                  offset += dash
                  return circle
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-extrabold leading-none tracking-tight text-slate-950">
                  {total}
                </span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                  {totalLabel}
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-2.5 text-xs sm:col-span-6">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        category.color || colors[index % colors.length],
                    }}
                  />
                  <span className="font-medium text-slate-700">{category.name}</span>
                </div>
                <span className="font-bold text-slate-900">
                  {category.count} ({Math.round((category.count / total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="mt-6 border-t border-gray-100 pt-4 text-center text-xs text-gray-500 sm:text-left">
        {footer}
      </div>
    </section>
  )
}

export default memo(CategoryChart)
