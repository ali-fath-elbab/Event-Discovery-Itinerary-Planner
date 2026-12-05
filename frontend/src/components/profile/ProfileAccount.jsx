export default function ProfileAccount({ onExport, onDeleteAccount }) {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Governance &amp; Archival
        </span>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Account Management
        </h2>
      </div>

      <div className="space-y-2 rounded-xl border border-amber-200/60 bg-amber-50 p-4">
        <div className="flex items-center gap-2 text-base font-bold text-amber-950">
          <span
            className="material-symbols-outlined text-[20px] text-amber-500"
            aria-hidden="true"
          >
            stars
          </span>
          VIP Platinum Active
        </div>

        <p className="text-xs leading-5 text-amber-900/80">
          You are exempt from all box office pickup and service charges (0% ticketing
          fees). Valid through March 2026.
        </p>
      </div>

      <div className="space-y-3 pt-1">
        <button
          type="button"
          onClick={onExport}
          className="flex w-full items-center justify-between rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-200"
        >
          <span className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[18px] text-slate-400"
              aria-hidden="true"
            >
              download_for_offline
            </span>
            <span>Export Ticket Data Archive (.JSON)</span>
          </span>

          <span
            className="material-symbols-outlined text-[16px] text-slate-400"
            aria-hidden="true"
          >
            arrow_forward_ios
          </span>
        </button>

        <p className="px-1 text-xs text-slate-500">
          In accordance with Egyptian Personal Data Protection Law No. 151 / 2020.
        </p>
      </div>

      <div className="flex flex-col items-center gap-1.5 pt-3 text-center">
        <button
          type="button"
          onClick={onDeleteAccount}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            no_accounts
          </span>
          <span>Deactivate or Delete ENTRADA Account</span>
        </button>

        <span className="text-xs text-slate-400">
          Deletion is immediate and permanent. Existing ticket records remain
          available in this demo, but ticket access after deletion is not supported.
        </span>
      </div>
    </section>
  )
}
