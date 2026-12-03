
export default function TicketTierCard({
  tier,
  onChange,
  onRemove,
  canRemove
}) {
  const subtotal = Number(tier.price || 0) * Number(tier.quantity || 0)

  return (
    <div className="rounded-2xl bg-slate-100 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold">{tier.name}</h3>

          <p className="mt-1 text-xs text-slate-500">
            {tier.description}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tier.badgeClass}`}>
            {tier.badge}
          </span>

          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(tier.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-red-600 hover:bg-red-50"
              aria-label={`Remove ${tier.name}`}
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`${tier.id}-price`}
            className="mb-2 block text-xs font-semibold text-slate-600"
          >
            Price per Ticket (EGP)
          </label>

          <input
            type="number"
            id={`${tier.id}-price`}
            min="0"
            step="1"
            value={tier.price}
            placeholder={tier.pricePlaceholder || '450'}
            onChange={(event) =>
              onChange(tier.id, 'price', event.target.value)
            }
            className="w-full rounded-full bg-white px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor={`${tier.id}-quantity`}
            className="mb-2 block text-xs font-semibold text-slate-600"
          >
            Available Quantity
          </label>

          <input
            type="number"
            id={`${tier.id}-quantity`}
            min="1"
            step="1"
            value={tier.quantity}
            placeholder={tier.quantityPlaceholder || '800'}
            onChange={(event) =>
              onChange(tier.id, 'quantity', event.target.value)
            }
            className="w-full rounded-full bg-white px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor={`${tier.id}-subtotal`}
            className="mb-2 block text-xs font-semibold text-slate-600"
          >
            Subtotal Potential (EGP)
          </label>

          <input
            type="text"
            id={`${tier.id}-subtotal`}
            readOnly
            value={subtotal > 0 ? subtotal.toLocaleString('en-EG') : ''}
            placeholder="0"
            className="w-full rounded-full bg-white px-4 py-3 text-sm outline-none"
          />
        </div>
      </div>
    </div>
  )
}
