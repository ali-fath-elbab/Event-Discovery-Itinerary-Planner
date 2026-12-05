export default function ProfileTastes({ district, onChangeDistrict, onMock }) {
  return (
    <section
      id="ticketing-preferences"
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Discovery Engine
          </span>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Taste Profile
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onMock('Tune taste profile')}
          aria-label="Tune taste profile"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            tune
          </span>
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Favorite Genres Breakdown</span>
          <span className="font-bold text-slate-900">Past 12 Months</span>
        </div>

        <div className="space-y-2">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-amber-400"
              style={{ width: '38%' }}
              title="Comedy: 38%"
            ></div>
            <div
              className="h-full bg-slate-900"
              style={{ width: '28%' }}
              title="Concerts: 28%"
            ></div>
            <div
              className="h-full bg-emerald-600"
              style={{ width: '18%' }}
              title="Festivals: 18%"
            ></div>
            <div
              className="h-full bg-slate-400"
              style={{ width: '16%' }}
              title="Art &amp; Theatre: 16%"
            ></div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
            <span className="flex items-center gap-1.5 text-slate-900">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400"></span>
              <span>Stand-up Comedy (38%)</span>
            </span>

            <span className="flex items-center gap-1.5 text-slate-900">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-900"></span>
              <span>Live Concerts (28%)</span>
            </span>

            <span className="flex items-center gap-1.5 text-slate-900">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-600"></span>
              <span>Indie Festivals (18%)</span>
            </span>

            <span className="flex items-center gap-1.5 text-slate-900">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-400"></span>
              <span>Art &amp; Theatre (16%)</span>
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <span className="block text-sm font-semibold text-slate-900">
          Preferred Venues in Cairo
        </span>

        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] text-amber-500"
                aria-hidden="true"
              >
                stadium
              </span>
              <div>
                <span className="block text-sm font-semibold text-slate-900">
                  Teatro 90
                </span>
                <span className="block text-xs text-slate-500">
                  New Cairo • 8 bookings
                </span>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-[18px] text-green-600"
              aria-hidden="true"
            >
              star
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] text-amber-500"
                aria-hidden="true"
              >
                nightlife
              </span>
              <div>
                <span className="block text-sm font-semibold text-slate-900">
                  Cairo Jazz Club 610
                </span>
                <span className="block text-xs text-slate-500">
                  Sheikh Zayed • 6 bookings
                </span>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-[18px] text-green-600"
              aria-hidden="true"
            >
              star
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-[20px] text-amber-500"
                aria-hidden="true"
              >
                account_balance
              </span>
              <div>
                <span className="block text-sm font-semibold text-slate-900">
                  Grand Egyptian Museum
                </span>
                <span className="block text-xs text-slate-500">
                  Giza Plateau • 4 bookings
                </span>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-[18px] text-green-600"
              aria-hidden="true"
            >
              star
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1 rounded-xl bg-slate-100 p-3.5">
        <span className="block text-xs text-slate-500">Primary Search District</span>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <span
              className="material-symbols-outlined text-[16px] text-amber-500"
              aria-hidden="true"
            >
              my_location
            </span>
            {district}
          </span>

          <button
            type="button"
            onClick={onChangeDistrict}
            className="text-xs text-slate-500 underline transition-colors hover:text-slate-900"
          >
            Change
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onMock('Edit Tastes & Alerts')}
        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-slate-100 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-200"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          edit_note
        </span>
        <span>Edit Tastes &amp; Alerts</span>
      </button>
    </section>
  )
}
