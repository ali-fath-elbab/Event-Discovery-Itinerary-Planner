import { formatMoney, paymentLabels } from '../../data/checkout.js'

export default function CheckoutSummary({
  booking,
  totals,
  delivery,
  payment,
  promo,
  onPromoChange,
  onApplyPromo,
  confirmed,
}) {
  const price = booking.items[0].price
  const ticketCount = booking.items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotalLabel = booking.items.every((item) => item.price === price)
    ? '(' + ticketCount + 'x ' + formatMoney(price) + ')'
    : '(' + ticketCount + ' tickets)'

  return (
    <div className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-28">
      <div className="bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.06)] overflow-hidden">
        <div className="p-5 bg-gradient-to-br from-surface-subtle to-surface-card flex gap-4">
          <div className="w-24 h-28 rounded-xl overflow-hidden flex-shrink-0 relative shadow-sm">
            <img
              className="w-full h-full object-cover"
              alt="Vibrant modern live indie music stage concert at Teatro 90 with warm amber stage lighting, crowd silhouettes, dramatic spotlight rays, and bold editorial atmosphere."
              src={booking.event.image}
            />
          </div>
          <div className="flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-center gap-1.5 mb-1 text-primary">
                <span className="w-2 h-2 rounded-full bg-status-available"></span>
                <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider">
                  {booking.event.title}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-text-primary font-extrabold truncate">
                {booking.event.venue}
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted mt-1 flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  calendar_month
                </span>
                <span>{booking.event.dateLabel}</span>
              </p>
            </div>
            <div className="flex items-center gap-1 text-text-muted font-body-sm text-body-sm mt-2">
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="truncate">{booking.event.location}</span>
            </div>
          </div>
        </div>
        {booking.items.map((item) => (
          <div
            key={item.id}
            className="px-5 py-3 bg-surface-subtle/90 flex items-center justify-between text-text-primary font-label-md text-label-md"
          >
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[18px] text-primary"
                aria-hidden="true"
              >
                event_seat
              </span>
              <span className="font-bold">
                {item.quantity}x {item.name}
              </span>
            </div>
            {item.seats && (
              <span className="text-text-muted font-body-sm text-body-sm font-medium">
                {item.seats}
              </span>
            )}
          </div>
        ))}
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between font-body-md text-body-md">
            <span className="text-text-muted">Tickets Subtotal {subtotalLabel}</span>
            <span className="font-semibold text-text-primary">
              {formatMoney(totals.subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between font-body-md text-body-md">
            <span className="text-text-muted flex items-center gap-1">
              <span>Booking &amp; Facility Service Fee</span>
              <span
                className="material-symbols-outlined text-[14px]"
                title="Authorized ticketing and platform maintenance fee"
              >
                info
              </span>
            </span>
            <span className="font-semibold text-text-primary">
              {formatMoney(totals.fee)}
            </span>
          </div>
          <div className="flex items-center justify-between font-body-md text-body-md">
            <span className="text-text-muted">
              Value Added Tax (14% VAT included)
            </span>
            <span className="font-semibold text-text-primary">{formatMoney(0)}</span>
          </div>
          <div className="pt-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span
                  className="material-symbols-outlined absolute left-3 top-2.5 text-[18px] text-text-muted"
                  aria-hidden="true"
                >
                  sell
                </span>
                <input
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-subtle text-text-primary uppercase font-mono text-[12px] outline-none placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
                  id="promo-input"
                  aria-label="Promo or Voucher code"
                  value={promo.input}
                  onChange={(event) => onPromoChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      onApplyPromo()
                    }
                  }}
                  placeholder="Promo or Voucher code"
                  type="text"
                />
              </div>
              <button
                className="px-4 py-2 rounded-xl bg-surface-subtle hover:bg-surface-variant font-label-md text-label-md text-text-primary font-bold transition-all"
                id="apply-promo"
                type="button"
                onClick={onApplyPromo}
              >
                Apply
              </button>
            </div>
            {promo.message && (
              <div
                role="status"
                id="promo-success"
                className={
                  'mt-2 flex items-center gap-1.5 font-body-sm text-body-sm font-semibold ' +
                  (promo.applied ? 'text-status-available' : 'text-red-700')
                }
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  {promo.applied ? 'check_circle' : 'error'}
                </span>
                <span>{promo.message}</span>
              </div>
            )}
          </div>
          {delivery !== 'digital' && (
            <SummaryRow label="Delivery" value={formatMoney(totals.deliveryFee)} />
          )}
          {payment !== 'card' && (
            <SummaryRow label="Payment Method" value={paymentLabels[payment]} />
          )}
          {totals.discount > 0 && (
            <SummaryRow
              label="Promo discount"
              value={'−' + formatMoney(totals.discount)}
            />
          )}
          <div className="pt-4 mt-2 flex items-baseline justify-between">
            <div>
              <span className="font-headline-md text-headline-md text-text-primary block font-extrabold">
                Total Amount
              </span>
              <span className="font-body-sm text-body-sm text-text-muted">
                Includes all taxes and gate fees
              </span>
            </div>
            <div className="text-right">
              <span className="font-headline-lg text-headline-lg text-text-primary font-black tracking-tight">
                {formatMoney(totals.total)}
              </span>
            </div>
          </div>
          <button
            className="w-full mt-3 disabled:opacity-50 py-3.5 px-6 rounded-full bg-primary-container hover:brightness-95 active:scale-[0.99] text-text-primary font-headline-sm text-headline-sm font-extrabold shadow-md transition-all flex items-center justify-center gap-2 group"
            id="pay-button"
            type="submit"
            disabled={confirmed}
          >
            <span
              className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              lock
            </span>
            <span>Confirm &amp; Pay {formatMoney(totals.total)}</span>
          </button>
          <p className="font-body-sm text-body-sm text-center text-text-muted mt-1">
            By pressing Confirm, you authorize ENTRADA to charge your selected
            method. Demo only.
          </p>
        </div>
        <div className="p-4 bg-surface-subtle/70 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center gap-1">
            <span
              className="material-symbols-outlined text-primary text-[20px]"
              aria-hidden="true"
            >
              security
            </span>
            <span className="font-label-sm text-label-sm text-text-primary font-bold">
              256-bit SSL
            </span>
            <span className="font-body-sm text-body-sm text-text-muted text-[10px]">
              Bank Grade
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span
              className="material-symbols-outlined text-status-available text-[20px]"
              aria-hidden="true"
            >
              verified
            </span>
            <span className="font-label-sm text-label-sm text-text-primary font-bold">
              Official Partner
            </span>
            <span className="font-body-sm text-body-sm text-text-muted text-[10px]">
              TicketsMarche
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span
              className="material-symbols-outlined text-tertiary text-[20px]"
              aria-hidden="true"
            >
              qr_code_2
            </span>
            <span className="font-label-sm text-label-sm text-text-primary font-bold">
              Instant Pass
            </span>
            <span className="font-body-sm text-body-sm text-text-muted text-[10px]">
              Apple &amp; Wallet
            </span>
          </div>
        </div>
      </div>
      <div className="p-space-md bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.03)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-subtle flex items-center justify-center flex-shrink-0 text-text-muted">
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              headset_mic
            </span>
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-text-primary block font-bold">
              Need assistance?
            </span>
            <span className="font-body-sm text-body-sm text-text-muted">
              Our Cairo support hotline is open 24/7
            </span>
          </div>
        </div>
        <a
          className="px-3.5 py-1.5 rounded-full bg-surface-subtle hover:bg-surface-variant font-label-md text-label-md text-text-primary font-bold transition-colors"
          href="tel:16826"
        >
          Call 16826
        </a>
      </div>
    </div>
  )
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between font-body-md text-body-md">
      <span className="text-text-muted">{label}</span>
      <span className="font-semibold text-text-primary">{value}</span>
    </div>
  )
}
