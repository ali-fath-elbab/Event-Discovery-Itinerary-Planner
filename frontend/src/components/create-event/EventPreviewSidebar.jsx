
function formatEGP(value) {
  return Number(value || 0).toLocaleString('en-EG')
}

export default function EventPreviewSidebar({
  formData,
  ticketTiers,
  heroPosterPreview
}) {
  const totalInventory = ticketTiers.reduce(
    (total, tier) => total + Number(tier.quantity || 0),
    0
  )

  const grossRevenue = ticketTiers.reduce(
    (total, tier) =>
      total + Number(tier.price || 0) * Number(tier.quantity || 0),
    0
  )

  const serviceFee = Math.round(grossRevenue * 0.05)
  const organizerPayout = grossRevenue - serviceFee

  const availablePrices = ticketTiers
    .map((tier) => Number(tier.price))
    .filter((price) => price > 0)

  const startingPrice =
    availablePrices.length > 0
      ? Math.min(...availablePrices)
      : 450

  let eventDateText = 'Event date and time'

  if (formData.eventDate) {
    eventDateText = new Date(
      `${formData.eventDate}T00:00:00`
    ).toLocaleDateString('en-EG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })

    if (formData.eventStart) {
      eventDateText += ` • ${formData.eventStart}`
    }
  }

  const hasValidTickets =
    ticketTiers.length > 0 &&
    ticketTiers.every(
      (tier) =>
        tier.price !== '' &&
        Number(tier.price) >= 0 &&
        tier.quantity !== '' &&
        Number(tier.quantity) >= 1
    )

  const hasValidSchedule = Boolean(
    formData.eventDate &&
    formData.eventStart &&
    formData.eventEnd &&
    formData.venue
  )

  const hasOrganizerDetails = Boolean(
    formData.organizerName.trim() &&
    formData.organizerEmail.trim() &&
    formData.legalConfirmation
  )

  return (
    <aside className="space-y-6">

      {/* Buyer Discovery Preview */}
      <section
        id="buyer-preview"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wide">
            Buyer Discovery Preview
          </h2>

          <span className="text-xs font-semibold text-green-700">
            ● Live Preview
          </span>
        </div>

        <img
          src={heroPosterPreview || '/assets/event-preview.jpg'}
          alt="Event poster preview"
          className="h-44 w-full rounded-xl object-cover"
        />

        <div className="py-4">
          <h3 className="font-bold">
            {formData.eventTitle || 'Your Event Title'}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            ◷ {eventDateText}
          </p>

          <p className="mt-2 text-sm text-slate-500">
            ⌖ {formData.venue || 'Selected Cairo venue'}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div>
            <p className="text-xs text-slate-500">
              Starting From
            </p>

            <p className="mt-1 font-bold">
              EGP {formatEGP(startingPrice)}
            </p>
          </div>

          <button
            type="button"
            className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold hover:bg-amber-300"
          >
            Get Tickets
          </button>
        </div>
      </section>

      {/* Revenue Projection */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">
          Revenue Projection
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Estimated ticket revenue
        </p>

        <div className="mt-5 space-y-4">

          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
              Total Available Inventory
            </span>

            <span className="font-bold">
              {formatEGP(totalInventory)} Tickets
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
              Projected Gross Revenue
            </span>

            <span className="font-bold">
              EGP {formatEGP(grossRevenue)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
              Estimated Service Fee
            </span>

            <span className="font-semibold text-red-600">
              - EGP {formatEGP(serviceFee)}
            </span>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <p className="text-sm text-slate-500">
              Estimated Organizer Payout
            </p>

            <p className="mt-2 text-2xl font-extrabold text-green-700">
              EGP {formatEGP(organizerPayout)}
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-slate-100 p-3 text-xs leading-5 text-slate-500">
          Figures update automatically from the entered ticket prices
          and quantities. The estimated service fee uses a 5% rate
          inferred from the Phase 2 example.
        </p>
      </section>

      {/* Publishing Readiness */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">
          Publishing Readiness
        </h2>

        <ul className="mt-4 space-y-3 text-sm">

          <li className="flex items-start gap-2">
            <span className={
              formData.eventTitle.trim()
                ? 'text-green-600'
                : 'text-slate-400'
            }>
              {formData.eventTitle.trim() ? '✓' : '○'}
            </span>

            <span>
              Title and category fields are available.
            </span>
          </li>

          <li className="flex items-start gap-2">
            <span className={
              hasValidSchedule
                ? 'text-green-600'
                : 'text-slate-400'
            }>
              {hasValidSchedule ? '✓' : '○'}
            </span>

            <span>
              Date, time and venue fields are available.
            </span>
          </li>

          <li className="flex items-start gap-2">
            <span className={
              hasValidTickets
                ? 'text-green-600'
                : 'text-slate-400'
            }>
              {hasValidTickets ? '✓' : '○'}
            </span>

            <span>
              Ticket prices and quantities can be entered.
            </span>
          </li>

          <li className="flex items-start gap-2">
            <span className={
              hasOrganizerDetails
                ? 'text-green-600'
                : 'text-slate-400'
            }>
              {hasOrganizerDetails ? '✓' : '○'}
            </span>

            <span>
              Organizer and legal details can be completed.
            </span>
          </li>

        </ul>

        <p className="mt-5 rounded-full bg-amber-50 px-4 py-3 text-center text-xs font-semibold text-amber-800">
          Complete the required information to submit your event.
        </p>
      </section>

    </aside>
  )
}
