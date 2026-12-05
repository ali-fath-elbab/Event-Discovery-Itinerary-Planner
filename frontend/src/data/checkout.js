import eventImage from '../../../phase-2-archive/assets/IMAGES/Ramy Sabry home.jpg'

export const demoBooking = {
  event: {
    id: 7,
    title: '20 years of Ramy Sabry Series',
    venue: 'El Arena, New Cairo',
    dateLabel: 'Thu, Oct 23, 2026 | 08:00 PM',
    location: 'New Cairo, Egypt',
    image: eventImage,
  },
  items: [
    {
      id: 'golden-circle',
      name: 'Golden Circle Zone',
      quantity: 2,
      price: 750,
      seats: 'Row G • Seats 14, 15',
    },
  ],
}

export const checkoutDefaults = {
  fullName: '',
  email: '',
  phone: '',
  nationalId: '',
  address: '',
  outlet: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  walletPhone: '',
  provider: '',
}

export const deliveryLabels = {
  digital: 'Digital E-Ticket',
  courier: 'Paper Ticket Delivery / Courier',
  outlet: 'Pick up at Authorized Outlet',
}

export const paymentLabels = {
  card: 'Card Payment',
  fawry: 'Fawry Pay',
  wallet: 'Smart Wallets',
  installments: 'Installments',
}

const moneyFormatter = new Intl.NumberFormat('en-EG', {
  style: 'currency',
  currency: 'EGP',
  currencyDisplay: 'code',
  numberingSystem: 'latn',
})

export function formatMoney(amount) {
  return moneyFormatter.format(amount).replace(/\u00a0/g, ' ')
}

export function getCheckoutBooking(state) {
  if (!state?.event?.title || !Array.isArray(state.items) || !state.items.length)
    return null

  const validItems = state.items.every(
    (item) =>
      item &&
      item.id != null &&
      typeof item.name === 'string' &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Number.isFinite(item.price) &&
      item.price >= 0,
  )
  if (!validItems) return null

  const date = new Date(state.event.dateISO + 'T00:00:00')
  const dateLabel = Number.isNaN(date.getTime())
    ? 'Date to be confirmed'
    : new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(date)

  return {
    event: {
      ...state.event,
      image: state.event.image || eventImage,
      venue: state.event.venue || 'Venue to be confirmed',
      location: state.event.location || '',
      dateLabel: state.event.dateLabel || dateLabel,
    },
    items: state.items,
  }
}

export const checkoutPromoCode = 'DESO10'

export function getCheckoutTotals(booking, delivery, promoCode) {
  const subtotalInPiastres = booking.items.reduce(
    (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
    0,
  )
  // Match the Event Details handoff, which rounds its 4% fee to a whole pound.
  const feeInPiastres = Math.round((subtotalInPiastres * 4) / 10000) * 100
  const deliveryInPiastres = delivery === 'courier' ? 5000 : 0
  const discountInPiastres =
    promoCode === checkoutPromoCode ? Math.round(subtotalInPiastres * 0.1) : 0

  return {
    subtotal: subtotalInPiastres / 100,
    fee: feeInPiastres / 100,
    deliveryFee: deliveryInPiastres / 100,
    discount: discountInPiastres / 100,
    total:
      (subtotalInPiastres +
        feeInPiastres +
        deliveryInPiastres -
        discountInPiastres) /
      100,
  }
}
