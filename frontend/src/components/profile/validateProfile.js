function isPastDate(value) {
  const date = new Date(value)
  const today = new Date()
  const startOfToday = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )

  if (Number.isNaN(date.getTime())) return false

  // Checking the original date catches dates JavaScript rolls over, such as February 30.
  const dateMatchesInput = date.toISOString().slice(0, 10) === value
  return dateMatchesInput && date.getTime() < startOfToday
}

export function validateProfile(profile) {
  const errors = {}

  if (!/\p{L}/u.test(profile.fullName)) {
    errors.fullName = 'Enter your full name.'
  }

  if (!isPastDate(profile.birthDate)) {
    errors.birthDate = 'Enter a valid date of birth in the past.'
  }

  const phone = profile.phone.replace(/[\s()-]/g, '')
  const egyptianMobile = /^(?:\+20|0020|0)?1[0125]\d{8}$/
  if (!egyptianMobile.test(phone)) {
    errors.phone = 'Enter an Egyptian mobile number, for example 100 123 4567.'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(profile.email)) {
    errors.email = 'Enter a valid email address.'
  }

  const isNationalId = /^\d{14}$/.test(profile.identity)
  const isPassportId =
    /^[a-z0-9]{5,12}$/i.test(profile.identity) && /[a-z]/i.test(profile.identity)
  if (!isNationalId && !isPassportId) {
    errors.identity =
      'Enter a 14-digit national ID or a passport ID of 5–12 letters and digits, including a letter.'
  }

  if (profile.language !== 'en' && profile.language !== 'ar') {
    errors.language = 'Choose a communication language.'
  }

  return errors
}
