export const providersByType = {
  card: ['Visa', 'Mastercard', 'Meeza'],
  wallet: ['Vodafone Cash', 'Orange Cash', 'Etisalat Cash', 'WE Pay', 'Fawry Pay', 'Apple Pay'],
}

export function validatePaymentMethod({ type, provider, displayName, lastFour }) {
  const errors = {}
  if (!Object.hasOwn(providersByType, type)) {
    errors.type = 'Choose a payment method.'
  } else if (!providersByType[type].includes(provider)) {
    errors.provider = 'Choose a supported provider.'
  }
  if (!/\p{L}/u.test(displayName) || displayName.length > 40 || /\d(?:[\s-]*\d){4}/.test(displayName)) {
    errors.displayName = 'Enter a display name with a letter, up to 40 characters, without account numbers.'
  }
  if (!/^\d{4}$/.test(lastFour)) {
    errors.lastFour = 'Enter exactly four digits.'
  }
  return errors
}

export function isSavedPaymentMethod(method) {
  return method && typeof method.id === 'string' &&
    ['type', 'provider', 'displayName', 'lastFour'].every((key) => typeof method[key] === 'string') &&
    Object.keys(validatePaymentMethod(method)).length === 0
}

const builtInPaymentMethods = [
  { id: 'meeza', type: 'card', provider: 'Meeza', displayName: 'Meeza National Debit', lastFour: '9012' },
  { id: 'mastercard', type: 'card', provider: 'Mastercard', displayName: 'CIB Titanium Mastercard', lastFour: '5678' },
  { id: 'vodafone', type: 'wallet', provider: 'Vodafone Cash', displayName: 'Vodafone Cash Wallet', lastFour: '4567' },
]

export function getPaymentMethods(preferences) {
  const savedMethods = preferences.paymentMethods.filter(isSavedPaymentMethod)

  // Older profiles stored only added methods and edits to sample methods.
  if (preferences.paymentMethodsInitialized) return savedMethods

  const builtInIds = new Set(builtInPaymentMethods.map(({ id }) => id))
  return [
    ...builtInPaymentMethods.map((method) => savedMethods.find(({ id }) => id === method.id) || method),
    ...savedMethods.filter(({ id }) => !builtInIds.has(id)),
  ]
}
