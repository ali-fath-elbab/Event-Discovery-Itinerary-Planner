import CheckoutError from './CheckoutError.jsx'
import CheckoutField from './CheckoutField.jsx'

export default function CheckoutPayment({
  payment,
  onChange,
  field,
  errors,
  saveCard,
  onSaveCardChange,
}) {
  return (
    <div className="p-space-lg bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.04)] flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-primary-container text-text-primary font-bold text-center leading-6 text-[12px]">
            3
          </span>
          <h2 className="font-headline-md text-headline-md text-text-primary">
            Payment Method
          </h2>
        </div>
        <div className="flex items-center gap-1.5 text-text-muted font-body-sm text-body-sm">
          <span
            className="material-symbols-outlined text-[16px] text-tertiary"
            aria-hidden="true"
          >
            lock
          </span>
          <span>PCI-DSS Certified</span>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" id="payment-options">
        <button
          className={
            'payment-btn p-3 rounded-xl text-left flex flex-col gap-2 transition-all ' +
            (payment === 'card'
              ? 'ring-2 ring-primary-container bg-surface-card shadow-sm'
              : 'bg-surface-subtle hover:bg-surface-variant')
          }
          data-payment="card"
          type="button"
          aria-pressed={payment === 'card'}
          onClick={() => onChange('card')}
        >
          <span
            className={
              'material-symbols-outlined text-[22px] ' +
              (payment === 'card' ? 'text-primary' : 'text-text-muted')
            }
            aria-hidden="true"
          >
            credit_card
          </span>
          <span className="font-label-md text-label-md text-text-primary font-bold leading-tight">
            Card Payment
          </span>
          <span className="font-body-sm text-body-sm text-text-muted">
            Visa, MC, Meeza
          </span>
        </button>
        <button
          className={
            'payment-btn p-3 rounded-xl text-left flex flex-col gap-2 transition-all ' +
            (payment === 'fawry'
              ? 'ring-2 ring-primary-container bg-surface-card shadow-sm'
              : 'bg-surface-subtle hover:bg-surface-variant')
          }
          data-payment="fawry"
          type="button"
          aria-pressed={payment === 'fawry'}
          onClick={() => onChange('fawry')}
        >
          <span
            className={
              'material-symbols-outlined text-[22px] ' +
              (payment === 'fawry' ? 'text-primary' : 'text-text-muted')
            }
            aria-hidden="true"
          >
            storefront
          </span>
          <span className="font-label-md text-label-md text-text-primary font-bold leading-tight">
            Fawry Pay
          </span>
          <span className="font-body-sm text-body-sm text-text-muted">
            Retail Kiosks
          </span>
        </button>
        <button
          className={
            'payment-btn p-3 rounded-xl text-left flex flex-col gap-2 transition-all ' +
            (payment === 'wallet'
              ? 'ring-2 ring-primary-container bg-surface-card shadow-sm'
              : 'bg-surface-subtle hover:bg-surface-variant')
          }
          data-payment="wallet"
          type="button"
          aria-pressed={payment === 'wallet'}
          onClick={() => onChange('wallet')}
        >
          <span
            className={
              'material-symbols-outlined text-[22px] ' +
              (payment === 'wallet' ? 'text-primary' : 'text-text-muted')
            }
            aria-hidden="true"
          >
            account_balance_wallet
          </span>
          <span className="font-label-md text-label-md text-text-primary font-bold leading-tight">
            Smart Wallets
          </span>
          <span className="font-body-sm text-body-sm text-text-muted">
            Vodafone, Orange
          </span>
        </button>
        <button
          className={
            'payment-btn p-3 rounded-xl text-left flex flex-col gap-2 transition-all ' +
            (payment === 'installments'
              ? 'ring-2 ring-primary-container bg-surface-card shadow-sm'
              : 'bg-surface-subtle hover:bg-surface-variant')
          }
          data-payment="installments"
          type="button"
          aria-pressed={payment === 'installments'}
          onClick={() => onChange('installments')}
        >
          <span
            className={
              'material-symbols-outlined text-[22px] ' +
              (payment === 'installments' ? 'text-primary' : 'text-text-muted')
            }
            aria-hidden="true"
          >
            payments
          </span>
          <span className="font-label-md text-label-md text-text-primary font-bold leading-tight">
            Installments
          </span>
          <span className="font-body-sm text-body-sm text-text-muted">
            valU / Sympl
          </span>
        </button>
      </div>
      {payment === 'card' && (
        <div
          className="p-4 rounded-xl bg-surface-subtle/70 flex flex-col gap-4"
          id="card-panel"
        >
          <div className="flex flex-col gap-1.5">
            <label
              className="font-label-md text-label-md text-text-primary"
              htmlFor="cardNumber"
            >
              Cardholder Number
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3.5 top-3 text-[18px] text-text-muted"
                aria-hidden="true"
              >
                credit_card
              </span>
              <input
                className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-surface-card text-text-primary font-mono text-[14px] outline-none placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
                id="cardNumber"
                maxLength="19"
                placeholder="4000 1234 5678 9010"
                type="text"
                {...field('cardNumber')}
                inputMode="numeric"
                autoComplete="off"
              />
              <div className="absolute right-3 top-2.5 flex items-center gap-1.5 text-text-muted text-[11px] font-bold">
                <span className="px-1.5 py-0.5 rounded bg-surface-subtle">VISA</span>
                <span className="px-1.5 py-0.5 rounded bg-surface-subtle">MC</span>
                <span className="px-1.5 py-0.5 rounded bg-surface-subtle">
                  MEEZA
                </span>
              </div>
              <CheckoutError name="cardNumber" errors={errors} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                className="font-label-md text-label-md text-text-primary"
                htmlFor="expiry"
              >
                Expires (MM/YY)
              </label>
              <input
                className="w-full px-4 py-2.5 rounded-xl bg-surface-card text-text-primary font-mono text-[14px] outline-none placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
                id="expiry"
                maxLength="5"
                placeholder="11/28"
                type="text"
                {...field('expiry')}
                inputMode="numeric"
                autoComplete="off"
              />
              <CheckoutError name="expiry" errors={errors} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                className="font-label-md text-label-md text-text-primary flex items-center justify-between"
                htmlFor="cvv"
              >
                <span>CVV / CVC</span>
                <span
                  className="material-symbols-outlined text-[16px] text-text-muted"
                  title="3 or 4 digits on back of card"
                >
                  help
                </span>
              </label>
              <input
                className="w-full px-4 py-2.5 rounded-xl bg-surface-card text-text-primary font-mono text-[14px] outline-none placeholder:text-text-muted focus:shadow-[0_0_0_2px_#ffc100]"
                id="cvv"
                maxLength="4"
                placeholder="•••"
                type="password"
                {...field('cvv')}
                inputMode="numeric"
                autoComplete="off"
              />
              <CheckoutError name="cvv" errors={errors} />
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <input
              className="w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer"
              id="saveCard"
              type="checkbox"
              checked={saveCard}
              onChange={onSaveCardChange}
            />
            <label
              className="font-body-sm text-body-sm text-text-muted cursor-pointer"
              htmlFor="saveCard"
            >
              Save card securely for future 1-tap bookings on ENTRADA
            </label>
          </div>
        </div>
      )}
      {payment === 'fawry' && (
        <div
          className="p-4 rounded-xl bg-surface-subtle flex flex-col gap-2"
          id="fawry-panel"
        >
          <span className="font-headline-sm text-headline-sm text-text-primary">
            Fawry Reference Code
          </span>
          <p className="font-body-sm text-body-sm text-text-muted">
            A dedicated 9-digit payment reference code will be generated upon
            confirmation. Pay at any nearby kiosk or retail outlet within 6 hours to
            retain your tickets.
          </p>
        </div>
      )}
      {payment === 'wallet' && (
        <div
          className="p-4 rounded-xl bg-surface-subtle flex flex-col gap-2"
          id="wallet-panel"
        >
          <span className="font-headline-sm text-headline-sm text-text-primary">
            Mobile Wallet Transfer
          </span>
          <p className="font-body-sm text-body-sm text-text-muted">
            Supports Vodafone Cash, Orange Money, Etisalat Cash, and WE Pay. Enter
            your registered wallet phone number on the next screen to receive the
            payment prompt.
          </p>
          <CheckoutField
            id="walletPhone"
            label="Wallet phone number"
            field={field}
            errors={errors}
            type="tel"
          />
        </div>
      )}
      {payment === 'installments' && (
        <div
          className="p-4 rounded-xl bg-surface-subtle flex flex-col gap-2"
          id="installments-panel"
        >
          <span className="font-headline-sm text-headline-sm text-text-primary">
            Buy Now, Pay Later (valU / Sympl)
          </span>
          <p className="font-body-sm text-body-sm text-text-muted">
            Split your order into 3 to 12 flexible monthly installments with zero
            interest during ongoing festival partnerships.
          </p>
          <CheckoutField
            id="provider"
            label="Installment provider"
            field={field}
            errors={errors}
            options={['valU', 'Sympl']}
          />
        </div>
      )}
    </div>
  )
}
