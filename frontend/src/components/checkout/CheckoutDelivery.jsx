import CheckoutField from './CheckoutField.jsx'

export default function CheckoutDelivery({ delivery, onChange, field, errors }) {
  return (
    <div className="p-space-lg bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.04)] flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-primary-container text-text-primary font-bold text-center leading-6 text-[12px]">
            2
          </span>
          <h2 className="font-headline-md text-headline-md text-text-primary">
            Delivery Method
          </h2>
        </div>
        <span className="px-2.5 py-1 bg-tertiary-container/20 text-on-tertiary-container rounded-full font-label-sm text-label-sm font-bold">
          Instant Dispatch
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <label
          className={
            'relative flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all ' +
            (delivery === 'digital'
              ? 'bg-surface-subtle/80 shadow-sm hover:bg-surface-subtle'
              : 'bg-surface-card hover:bg-surface-subtle/50')
          }
        >
          <input
            className="mt-1 w-4 h-4 text-primary focus:ring-0 cursor-pointer"
            name="delivery_method"
            type="radio"
            value="digital"
            checked={delivery === 'digital'}
            onChange={onChange}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-text-primary flex items-center gap-2">
                <span>Digital E-Ticket</span>
                <span className="px-2 py-0.5 rounded-full bg-status-available/10 text-status-available font-label-sm text-label-sm font-bold">
                  Recommended
                </span>
              </span>
              <span className="font-label-md text-label-md text-status-available font-bold">
                Free
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-text-muted mt-1">
              Instant delivery to your email and SMS. Includes Apple / Google Wallet
              pass and encrypted gate QR code.
            </p>
          </div>
        </label>
        <label
          className={
            'relative flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all ' +
            (delivery === 'courier'
              ? 'bg-surface-subtle/80 shadow-sm hover:bg-surface-subtle'
              : 'bg-surface-card hover:bg-surface-subtle/50')
          }
        >
          <input
            className="mt-1 w-4 h-4 text-primary focus:ring-0 cursor-pointer"
            name="delivery_method"
            type="radio"
            value="courier"
            checked={delivery === 'courier'}
            onChange={onChange}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-text-primary">
                Paper Ticket Delivery / Courier
              </span>
              <span className="font-label-md text-label-md text-text-primary font-bold">
                +EGP 50.00
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-text-muted mt-1">
              Doorstep courier delivery across Greater Cairo &amp; Giza within 48-72
              business hours before showtime.
            </p>
          </div>
        </label>
        <label
          className={
            'relative flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all ' +
            (delivery === 'outlet'
              ? 'bg-surface-subtle/80 shadow-sm hover:bg-surface-subtle'
              : 'bg-surface-card hover:bg-surface-subtle/50')
          }
        >
          <input
            className="mt-1 w-4 h-4 text-primary focus:ring-0 cursor-pointer"
            name="delivery_method"
            type="radio"
            value="outlet"
            checked={delivery === 'outlet'}
            onChange={onChange}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-headline-sm text-headline-sm text-text-primary">
                Pick up at Authorized Outlet
              </span>
              <span className="font-label-md text-label-md text-status-available font-bold">
                Free
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-text-muted mt-1">
              Collect from TicketsMarche partner booths at Citystars Heliopolis, Mall
              of Arabia, or Arkan Plaza Sheikh Zayed.
            </p>
          </div>
        </label>
      </div>
      {delivery === 'courier' && (
        <CheckoutField
          id="address"
          label="Delivery address"
          field={field}
          errors={errors}
        />
      )}
      {delivery === 'outlet' && (
        <CheckoutField
          id="outlet"
          label="Pickup outlet"
          field={field}
          errors={errors}
          options={[
            'Citystars Heliopolis',
            'Mall of Arabia',
            'Arkan Plaza Sheikh Zayed',
          ]}
        />
      )}
    </div>
  )
}
