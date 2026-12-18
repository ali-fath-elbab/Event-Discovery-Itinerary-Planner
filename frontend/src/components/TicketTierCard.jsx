import { formatCurrency } from '../utils/formatters.js'
import { MaterialIcon } from './Icon.jsx'

const iconTones = {
  slate: 'bg-slate-100 text-slate-800',
  amber: 'bg-amber-100 text-amber-800',
}

export default function TicketTierCard({ tier, quantity, onChange }) {
  return (
    <article
      aria-labelledby={`${tier.id}-name`}
      className={
        tier.popular
          ? 'relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md ring-2 ring-amber-400'
          : 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'
      }
    >
      {tier.popular && (
        <p className="absolute right-0 top-0 rounded-bl-xl bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-slate-950">
          Most Popular
        </p>
      )}

      <div
        className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-center ${tier.popular ? 'mt-2' : ''}`}
      >
        <div className="flex items-start gap-4">
          <span
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${iconTones[tier.tone] ?? iconTones.slate}`}
            aria-hidden="true"
          >
            <MaterialIcon name={tier.icon} className="text-2xl" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                id={`${tier.id}-name`}
                className="text-lg font-bold text-slate-900"
              >
                {tier.name}
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  tier.tag === 'VIP Premium'
                    ? 'bg-amber-100 font-bold text-amber-900'
                    : 'bg-slate-100 font-medium text-slate-700'
                }`}
              >
                {tier.tag}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{tier.description}</p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span
                className={`flex items-center gap-1 font-medium ${
                  tier.statusTone === 'emerald'
                    ? 'text-emerald-700'
                    : 'text-orange-700'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    tier.statusTone === 'emerald'
                      ? 'bg-emerald-600'
                      : 'bg-orange-600'
                  }`}
                  aria-hidden="true"
                ></span>
                {tier.status}
              </span>
              <span aria-hidden="true">&bull;</span>
              <span>{tier.note}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <p className="text-right">
            <span className="block text-lg font-extrabold text-slate-900">
              {formatCurrency(tier.price)}
            </span>
            <span className="block text-xs text-slate-600">incl. VAT</span>
          </p>
          <div
            role="group"
            aria-label={`${tier.name} quantity`}
            className="flex items-center rounded-full bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => onChange(tier.id, -1)}
              disabled={quantity === 0}
              aria-label={`Remove one ${tier.name} ticket`}
              className="grid h-8 w-8 place-items-center rounded-full bg-white text-slate-900 hover:bg-slate-200 disabled:opacity-40"
            >
              <MaterialIcon name="remove" className="text-base" />
            </button>
            <span className="w-8 text-center text-sm font-bold">{quantity}</span>
            <button
              type="button"
              onClick={() => onChange(tier.id, 1)}
              aria-label={`Add one ${tier.name} ticket`}
              className="grid h-8 w-8 place-items-center rounded-full bg-white text-slate-900 hover:bg-slate-200"
            >
              <MaterialIcon name="add" className="text-base" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
