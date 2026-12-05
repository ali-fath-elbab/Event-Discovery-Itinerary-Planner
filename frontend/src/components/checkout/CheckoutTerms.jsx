import CheckoutError from './CheckoutError.jsx'

export default function CheckoutTerms({ accepted, onChange, errors, onInfo }) {
  function openPolicy(event, title) {
    event.preventDefault()
    onInfo(title)
  }

  return (
    <div
      id="checkout-terms"
      className="p-space-md bg-surface-card rounded-2xl shadow-[0_4px_20px_-2px_rgba(16,24,40,0.04)] flex items-start gap-3"
    >
      <input
        className="mt-1 w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer flex-shrink-0"
        id="termsAgree"
        type="checkbox"
        checked={accepted}
        onChange={onChange}
        aria-invalid={Boolean(errors.termsAgree)}
        aria-describedby={errors.termsAgree ? 'termsAgree-error' : undefined}
      />
      <div>
        <label
          className="font-body-sm text-body-sm text-text-muted cursor-pointer"
          htmlFor="termsAgree"
        >
          I agree to the{' '}
          <a
            className="text-text-primary font-bold underline hover:text-primary"
            href="#checkout-terms"
            onClick={(event) => openPolicy(event, 'Terms & Conditions')}
          >
            Terms &amp; Conditions
          </a>
          {', high-security gate entrance policies, and '}
          <a
            className="text-text-primary font-bold underline hover:text-primary"
            href="#checkout-terms"
            onClick={(event) =>
              openPolicy(event, 'TicketsMarche Refund & Exchange Policy')
            }
          >
            TicketsMarche Refund &amp; Exchange Policy
          </a>
          {
            '. All sales for live shows at El Arena, New Cairo are final unless event rescheduling occurs.'
          }
        </label>
        <CheckoutError name="termsAgree" errors={errors} />
      </div>
    </div>
  )
}
