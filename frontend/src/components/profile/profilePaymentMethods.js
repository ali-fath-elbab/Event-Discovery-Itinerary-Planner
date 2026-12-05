export const providersByType = {
  card: ['Visa', 'Mastercard', 'Meeza'],
  wallet: [
    'Vodafone Cash',
    'Orange Cash',
    'Etisalat Cash',
    'WE Pay',
    'Fawry Pay',
    'Apple Pay',
  ],
}

export function validatePaymentMethod({ type, provider, displayName, lastFour }) {
  const errors = {}
  if (!Object.hasOwn(providersByType, type)) {
    errors.type = 'Choose a payment method.'
  } else if (!providersByType[type].includes(provider)) {
    errors.provider = 'Choose a supported provider.'
  }
  if (
    !/\p{L}/u.test(displayName) ||
    displayName.length > 40 ||
    /\d(?:[\s-]*\d){4}/.test(displayName)
  ) {
    errors.displayName =
      'Enter a display name with a letter, up to 40 characters, without account numbers.'
  }
  if (!/^\d{4}$/.test(lastFour)) {
    errors.lastFour = 'Enter exactly four digits.'
  }
  return errors
}

export function isSavedPaymentMethod(method) {
  return (
    method &&
    typeof method.id === 'string' &&
    ['type', 'provider', 'displayName', 'lastFour'].every(
      (key) => typeof method[key] === 'string',
    ) &&
    Object.keys(validatePaymentMethod(method)).length === 0
  )
}

export function getPaymentMethods(preferences) {
  return (preferences.paymentMethods || []).filter(isSavedPaymentMethod)
}
