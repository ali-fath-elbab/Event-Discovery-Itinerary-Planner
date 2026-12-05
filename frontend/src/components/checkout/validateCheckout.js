const egyptianMobile = /^(?:\+20|0020|0)?1[0125]\d{8}$/

function isMobile(value) {
  return egyptianMobile.test(value.replace(/[\s()-]/g, ''))
}

export default function validateCheckout(values, delivery, payment, accepted) {
  const errors = {}
  const nameParts = values.fullName
    .trim()
    .split(/\s+/)
    .filter((part) => /\p{L}/u.test(part))
  if (nameParts.length < 2) errors.fullName = 'Enter your first and last name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email address.'
  if (!isMobile(values.phone)) errors.phone = 'Enter a valid Egyptian mobile number.'
  if (
    !/^(?:\d{14}|(?=[a-z0-9]{5,12}$)(?=.*[a-z])[a-z0-9]+)$/i.test(
      values.nationalId.trim(),
    )
  ) {
    errors.nationalId = 'Enter a 14-digit Egyptian ID or a valid passport ID.'
  }
  if (delivery === 'courier' && !values.address.trim())
    errors.address = 'Enter the courier delivery address.'
  if (delivery === 'outlet' && !values.outlet)
    errors.outlet = 'Choose a pickup outlet.'

  if (payment === 'card') {
    if (!/^\d{13,19}$/.test(values.cardNumber.replace(/[ -]/g, '')))
      errors.cardNumber = 'Enter a demo card number with 13 to 19 digits.'
    const expiry = /^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/.exec(values.expiry.trim())
    const today = new Date()
    if (
      !expiry ||
      new Date(2000 + Number(expiry[2]), Number(expiry[1]), 1) <= today
    ) {
      errors.expiry = 'Enter a valid expiry date in MM/YY format.'
    }
    if (!/^\d{3,4}$/.test(values.cvv.trim()))
      errors.cvv = 'Enter a 3- or 4-digit demo security code.'
  }
  if (payment === 'wallet' && !isMobile(values.walletPhone))
    errors.walletPhone = 'Enter a valid Egyptian wallet number.'
  if (payment === 'installments' && !values.provider)
    errors.provider = 'Choose an installment provider.'
  if (!accepted) errors.termsAgree = 'Accept the terms before confirming your order.'

  return errors
}
