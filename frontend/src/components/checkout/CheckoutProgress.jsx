export default function CheckoutProgress({ confirmed }) {
  return (
    <section
      className="w-full bg-surface-card shadow-[0_4px_20px_-2px_rgba(16,24,40,0.03)] border-b-0 py-space-md mb-space-lg">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-space-md">
          <nav aria-label="Checkout Progress"
            className="flex items-center gap-2 sm:gap-4 overflow-x-auto w-full lg:w-auto py-1">
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span
                className="w-7 h-7 rounded-full bg-status-available text-on-primary flex items-center justify-center font-label-sm text-label-sm shadow-sm">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">check</span>
              </span>
              <div className="flex flex-col">
                <span
                  className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Step
                  1</span>
                <span className="font-label-md text-label-md text-text-primary font-bold">Ticket
                  Selection</span>
              </div>
            </div>
            <span className="w-6 sm:w-10 h-0.5 bg-status-available/40 flex-shrink-0"></span>
            <div className="flex items-center gap-2.5 flex-shrink-0" aria-current={confirmed ? undefined : "step"}>
              <span
                className="w-7 h-7 rounded-full bg-primary-container text-text-primary flex items-center justify-center font-label-sm text-label-sm font-bold ring-4 ring-primary-container/20 shadow-sm">
                2
              </span>
              <div className="flex flex-col">
                <span
                  className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">{confirmed ? "Step 2" : "Active"}</span>
                <span className="font-label-md text-label-md text-text-primary font-bold">Customer
                  Info</span>
              </div>
            </div>
            <span className="w-6 sm:w-10 h-0.5 bg-border-subtle flex-shrink-0"></span>
            <div className="flex items-center gap-2.5 flex-shrink-0 opacity-60">
              <span
                className="w-7 h-7 rounded-full bg-surface-subtle text-text-muted flex items-center justify-center font-label-sm text-label-sm">
                3
              </span>
              <div className="flex flex-col">
                <span
                  className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Step
                  3</span>
                <span className="font-label-md text-label-md text-text-muted">Payment Method</span>
              </div>
            </div>
            <span className="w-6 sm:w-10 h-0.5 bg-border-subtle flex-shrink-0"></span>
            <div className={"flex items-center gap-2.5 flex-shrink-0" + (confirmed ? "" : " opacity-60")} aria-current={confirmed ? "step" : undefined}>
              <span
                className="w-7 h-7 rounded-full bg-surface-subtle text-text-muted flex items-center justify-center font-label-sm text-label-sm">
                4
              </span>
              <div className="flex flex-col">
                <span
                  className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider">Step
                  4</span>
                <span className="font-label-md text-label-md text-text-muted">Confirmation</span>
              </div>
            </div>
          </nav>

        </div>
      </div>
    </section>
  )
}
