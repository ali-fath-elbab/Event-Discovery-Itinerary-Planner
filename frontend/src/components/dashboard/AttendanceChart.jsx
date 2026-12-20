
import { memo, useEffect, useMemo, useState } from 'react'

const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const EMPTY_DATA = {}

function getPoints(values) {
  const maxValue = Math.max(...values, 1)
  return values.map((value, index) => ({
    x: 48 + (index * 516) / (values.length - 1),
    y: 205 - (value / maxValue) * 175,
  }))
}

function AttendanceChart({
  dataByYear = EMPTY_DATA,
  title = 'Bookings Over Time',
  measure = 'bookings',
  loading = false,
}) {
  const years = useMemo(
    () => Object.keys(dataByYear).sort(),
    [dataByYear],
  )

  const [selectedYear, setSelectedYear] = useState(
    years[years.length - 1] || String(new Date().getFullYear()),
  )

  const availableYearKey = years.join('|')

  const activeYear = years.includes(selectedYear)
    ? selectedYear
    : years[years.length - 1] || String(new Date().getFullYear())

  const values = useMemo(() => {
    return Array.from({ length: 12 }, (_, index) => {
      const value = Number(dataByYear[activeYear]?.[index])
      return Number.isFinite(value) && value > 0 ? value : 0
    })
  }, [dataByYear, activeYear])

  useEffect(() => {
    setSelectedYear(activeYear)
  }, [activeYear, availableYearKey])

  const hasData = values.some((value) => value > 0)
  const points = useMemo(() => getPoints(values), [values])
  const linePoints = points.map((point) => `${point.x},${point.y}`).join(' ')
  const areaPoints = `${linePoints} 564,205 48,205`
  const peak = Math.max(...values, 0)
  const unit = measure === 'revenue' ? 'EGP' : 'bookings'

  const total = useMemo(
    () => values.reduce((sum, value) => sum + value, 0),
    [values],
  )

  return (
    <section className="flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
          <p className="text-xs font-medium text-gray-400">
            {measure === 'revenue'
              ? 'Confirmed revenue grouped by booking month'
              : 'Confirmed bookings grouped by booking month'}
            {activeYear ? ` in ${activeYear}` : ''}
          </p>
        </div>
        {years.length > 1 && (
          <div className="flex shrink-0 rounded-full bg-gray-100/80 p-0.5 text-[10px] font-bold text-gray-500">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`rounded-full px-2.5 py-1 transition ${activeYear === year ? 'bg-white text-slate-950 shadow-sm' : 'text-gray-400 hover:text-slate-800'}`}
              >
                {year}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <div
          aria-hidden="true"
          className="min-h-[220px] animate-pulse rounded-2xl bg-slate-50 p-6"
        >
          <div className="h-full rounded-xl bg-slate-100" />
        </div>
      ) : !hasData ? (
        <div className="flex min-h-[220px] items-center justify-center rounded-2xl bg-slate-50 text-sm font-medium text-gray-500">
          No qualifying bookings yet.
        </div>
      ) : (
        <div className="relative min-h-[220px] w-full">
          <div className="pointer-events-none absolute left-[78%] top-[12%] z-10 -translate-x-1/2 -translate-y-full">
            <div className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-center text-white shadow-lg">
              <div className="flex items-center justify-center gap-1 text-[9px] font-black uppercase tracking-wider text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>Peak</span>
              </div>
              <p className="mt-0.5 whitespace-nowrap text-[11px] font-bold">
                {measure === 'revenue'
                  ? `EGP ${peak.toLocaleString()}`
                  : `${peak} bookings`}{' '}
                · {activeYear}
              </p>
            </div>
          </div>
          <svg
            className="h-full w-full overflow-visible"
            viewBox="0 0 600 240"
            fill="none"
            role="img"
            aria-label={`${title} chart`}
          >
            <defs>
              <linearGradient id="amberCurveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.38" />
                <stop offset="60%" stopColor="#FBBF24" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[30, 85, 145].map((y, index) => (
              <g key={y}>
                <line
                  x1="40"
                  y1={y}
                  x2="580"
                  y2={y}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x="22"
                  y={y + 4}
                  textAnchor="middle"
                  className="fill-gray-300 text-[10px]"
                >
                  {measure === 'revenue'
                    ? Math.round((peak * (3 - index)) / 3).toLocaleString()
                    : Math.round((peak * (3 - index)) / 3)}
                </text>
              </g>
            ))}
            <line
              x1="40"
              y1="205"
              x2="580"
              y2="205"
              stroke="#E2E8F0"
              strokeWidth="1"
            />
            <polygon points={areaPoints} fill="url(#amberCurveGrad)" />
            <polyline
              points={linePoints}
              stroke="#F59E0B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((point, index) => (
              <circle
                key={months[index]}
                cx={point.x}
                cy={point.y}
                r={values[index] === peak ? 5 : 3.5}
                fill={values[index] === peak ? '#F59E0B' : '#FFFFFF'}
                stroke="#F59E0B"
                strokeWidth="2"
              />
            ))}
            {months.map((month, index) => (
              <text
                key={month}
                x={points[index].x}
                y="224"
                textAnchor="middle"
                className={`text-[10px] font-semibold ${values[index] === peak ? 'fill-slate-950' : 'fill-gray-400'}`}
              >
                {month}
              </text>
            ))}
          </svg>
        </div>
      )}
      <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-4 text-xs sm:flex-row">
        {loading ? (
          <div
            aria-hidden="true"
            className="h-4 w-32 animate-pulse rounded bg-slate-100"
          />
        ) : (
          <>
            <span className="font-medium text-slate-700">
              Total {unit}:{' '}
              <strong className="font-bold text-slate-950">
                {measure === 'revenue'
                  ? `EGP ${total.toLocaleString()}`
                  : total}
              </strong>
            </span>
            <span className="font-bold text-slate-800">
              Confirmed {measure === 'revenue' ? 'revenue' : 'bookings'}
            </span>
          </>
        )}
      </div>
    </section>
  )
}

export default memo(AttendanceChart)
