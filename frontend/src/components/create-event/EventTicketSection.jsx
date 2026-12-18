import TicketTierCard from './TicketTierCard'
import FieldError from './FieldError'

export default function EventTicketSection({
  ticketTiers,
  fieldErrors = {},
  onTierChange,
  onAddTier,
  onRemoveTier,
}) {
  return (
    <section
      id="ticket-tiers"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">3. Ticket Tiers &amp; Pricing</h2>

          <p className="mt-1 text-sm text-slate-500">
            Configure ticket prices and available quantities.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold">
          Currency: EGP
        </span>
      </div>

      <div className="space-y-4">
        {ticketTiers.map((tier) => (
          <TicketTierCard
            key={tier.id}
            tier={tier}
            onChange={onTierChange}
            onRemove={onRemoveTier}
            canRemove={tier.id !== 'regular' && tier.id !== 'vip'}
          />
        ))}
      </div>
      <FieldError
        id="ticket-tiers-error"
        message={fieldErrors.ticketTiers?.join(' ')}
      />

      <button
        type="button"
        onClick={onAddTier}
        className="mt-4 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold hover:bg-slate-200"
      >
        + Add Another Ticket Tier
      </button>
    </section>
  )
}
