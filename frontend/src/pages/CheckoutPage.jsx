import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CheckoutCustomer from '../components/checkout/CheckoutCustomer.jsx'
import CheckoutDelivery from '../components/checkout/CheckoutDelivery.jsx'
import CheckoutFooter from '../components/checkout/CheckoutFooter.jsx'
import CheckoutPayment from '../components/checkout/CheckoutPayment.jsx'
import CheckoutSummary from '../components/checkout/CheckoutSummary.jsx'
import CheckoutTerms from '../components/checkout/CheckoutTerms.jsx'
import validateCheckout from '../components/checkout/validateCheckout.js'
import {
  checkoutDefaults,
  checkoutPromoCode,
  deliveryLabels,
  formatMoney,
  getCheckoutBooking,
  getCheckoutTotals,
  paymentLabels,
} from '../data/checkout.js'
import './CheckoutPage.css'
import { useAppData } from '../context/AppDataContext.jsx'

export default function CheckoutPage() {
  const location = useLocation()
  const booking = getCheckoutBooking(location.state)
  if (!booking)
    return (
      <div className="min-h-[50vh] p-10 text-center">
        <h1 className="text-2xl font-bold">No tickets selected</h1>
        <Link
          className="mt-5 inline-block font-semibold text-amber-700"
          to="/events"
        >
          Browse events
        </Link>
      </div>
    )
  return <Checkout key={location.key} booking={booking} />
}

function Checkout({ booking }) {
  const [values, setValues] = useState({ ...checkoutDefaults })
  const { activeUser, profile, confirmBooking, promoCodes, showToast } =
    useAppData()
  const [delivery, setDelivery] = useState('digital')
  const [payment, setPayment] = useState('card')
  const [saveCard, setSaveCard] = useState(true)
  const [accepted, setAccepted] = useState(true)
  const [errors, setErrors] = useState({})
  const [promo, setPromo] = useState({ input: '', applied: '', message: '' })
  const [confirmation, setConfirmation] = useState(null)
  const [confirmationOpen, setConfirmationOpen] = useState(false)
  const [information, setInformation] = useState('')
  const dialog = useRef(null)

  const totals = getCheckoutTotals(booking, delivery, promo.applied)

  useEffect(() => {
    if ((confirmationOpen || information) && !dialog.current.open)
      dialog.current.showModal()
  }, [confirmationOpen, information])

  useEffect(() => {
    if (!activeUser) return
    setValues((current) => ({
      ...current,
      fullName: profile?.fullName || activeUser.name,
      email: profile?.email || activeUser.email,
      phone: profile?.phone || current.phone,
    }))
  }, [activeUser, profile])

  function field(name) {
    return {
      name,
      value: values[name],
      onChange: (event) => {
        setValues({ ...values, [name]: event.target.value })
        setErrors({ ...errors, [name]: undefined })
        setConfirmation(null)
      },
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    }
  }

  function changeDelivery(event) {
    setDelivery(event.target.value)
    setConfirmation(null)
    setErrors({ ...errors, address: undefined, outlet: undefined })
  }

  function changePayment(next) {
    if (next === payment) return
    setPayment(next)
    setConfirmation(null)
    setValues({ ...values, cardNumber: '', expiry: '', cvv: '' })
    setErrors({
      ...errors,
      cardNumber: undefined,
      expiry: undefined,
      cvv: undefined,
      walletPhone: undefined,
      provider: undefined,
    })
  }

  function applyPromo() {
    const code = promo.input.trim().toUpperCase()
    const applied = promoCodes[code] ? code : ''
    const discount = getCheckoutTotals(booking, delivery, applied).discount
    let message =
      'That promo code is invalid. Try ' +
      checkoutPromoCode +
      ' for 10% off tickets.'
    if (!code) message = 'Enter a promo or voucher code.'
    if (applied)
      message =
        "Promo code '" +
        checkoutPromoCode +
        "' applied (-" +
        formatMoney(discount) +
        ')'
    setPromo({ input: promo.input, applied, message })
    setConfirmation(null)
  }

  function confirmOrder(event) {
    event.preventDefault()
    if (confirmation) return

    const nextErrors = validateCheckout(values, delivery, payment, accepted)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(firstError)?.focus()
      return
    }

    const reference = crypto.randomUUID().slice(0, 8).toUpperCase()
    const fawryCode =
      payment === 'fawry'
        ? String(
            100000000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000000),
          )
        : ''
    const nextConfirmation = {
      reference: 'ENT-' + reference,
      fawryCode,
      total: totals.total,
      paymentLabel: paymentLabels[payment],
      deliveryLabel: deliveryLabels[delivery],
      deliveryDetail:
        delivery === 'digital'
          ? values.email
          : delivery === 'courier'
            ? values.address
            : values.outlet,
    }
    try {
      confirmBooking({
        reference: nextConfirmation.reference,
        eventId: booking.event.id,
        event: booking.event,
        items: booking.items,
        total: totals.total,
        amountPaid: totals.total,
        status: 'confirmed',
        payment: paymentLabels[payment],
        delivery: deliveryLabels[delivery],
      })
    } catch (error) {
      showToast(error.message || 'Could not confirm your booking.', 'error')
      return
    }
    setConfirmation(nextConfirmation)
    setValues({ ...values, cardNumber: '', expiry: '', cvv: '' })
    setConfirmationOpen(true)
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <div className="entrada-checkout bg-canvas-bg font-body-md text-body-md text-text-primary min-h-screen">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        precedence="checkout"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        precedence="profile"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        precedence="profile"
      />
      <main className="w-full bg-canvas-bg min-h-[calc(100vh-80px)]">
        <section className="w-full pb-space-2xl">
          <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
            <form
              noValidate
              autoComplete="off"
              onSubmit={confirmOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start"
            >
              <div className="mt-space-lg lg:col-span-7 flex min-w-0 flex-col gap-space-lg">
                <CheckoutCustomer field={field} errors={errors} />
                <CheckoutDelivery
                  delivery={delivery}
                  onChange={changeDelivery}
                  field={field}
                  errors={errors}
                />
                <CheckoutPayment
                  payment={payment}
                  onChange={changePayment}
                  field={field}
                  errors={errors}
                  saveCard={saveCard}
                  onSaveCardChange={(event) => setSaveCard(event.target.checked)}
                />
                <CheckoutTerms
                  accepted={accepted}
                  onChange={(event) => {
                    setAccepted(event.target.checked)
                    setErrors({ ...errors, termsAgree: undefined })
                    setConfirmation(null)
                  }}
                  errors={errors}
                  onInfo={setInformation}
                />
                {hasErrors && (
                  <p role="alert" className="text-sm font-semibold text-red-700">
                    Check the highlighted fields before confirming your order.
                  </p>
                )}
              </div>

              <CheckoutSummary
                booking={booking}
                totals={totals}
                delivery={delivery}
                payment={payment}
                promo={promo}
                onPromoChange={(input) => setPromo({ ...promo, input })}
                onApplyPromo={applyPromo}
                confirmed={Boolean(confirmation)}
              />
            </form>
          </div>
        </section>
      </main>
      <CheckoutFooter onInfo={setInformation} />

      <dialog
        ref={dialog}
        onClose={() => {
          setInformation('')
          setConfirmationOpen(false)
        }}
        aria-labelledby="checkout-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border-subtle bg-surface-card p-6 text-text-primary shadow-lg backdrop:bg-black/50"
      >
        <div className="space-y-4">
          <h2 id="checkout-dialog-title" className="text-xl font-bold">
            {information || 'Order confirmed'}
          </h2>
          {information ? (
            <p className="text-sm text-text-muted">
              This information is unavailable in the Checkout demo.
            </p>
          ) : (
            confirmation && (
              <div className="space-y-2 text-sm">
                <p role="status">
                  Demo confirmation {confirmation.reference}. No payment was
                  processed and no card details were saved.
                </p>
                <p>
                  <strong>Total:</strong> {formatMoney(confirmation.total)}
                </p>
                <p>
                  <strong>Payment:</strong> {confirmation.paymentLabel}
                </p>
                {confirmation.fawryCode && (
                  <p>
                    <strong>Demo Fawry reference:</strong> {confirmation.fawryCode}
                  </p>
                )}
                <p>
                  <strong>Delivery:</strong> {confirmation.deliveryLabel} ·{' '}
                  {confirmation.deliveryDetail}
                </p>
              </div>
            )
          )}
          <form method="dialog">
            <button
              autoFocus
              className="rounded-full bg-primary-container px-5 py-2 font-bold"
            >
              Close
            </button>
          </form>
        </div>
      </dialog>
    </div>
  )
}
