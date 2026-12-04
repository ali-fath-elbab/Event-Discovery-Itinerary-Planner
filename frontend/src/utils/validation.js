export function validateProfile(profile) {
  const errors = {}

  if (!/\p{L}/u.test(profile.fullName)) errors.fullName = 'Enter your full name.'

  const birthDate = new Date(profile.birthDate)
  const today = new Date()
  const todayAtUtcMidnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  if (!/^\d{4}-\d{2}-\d{2}$/.test(profile.birthDate)
    || Number.isNaN(birthDate.getTime())
    || birthDate.toISOString().slice(0, 10) !== profile.birthDate
    || birthDate.getTime() >= todayAtUtcMidnight) {
    errors.birthDate = 'Enter a valid date of birth in the past.'
  }

  if (!/^(?:\+20|0020|0)?1[0125]\d{8}$/.test(profile.phone.replace(/[\s()-]/g, ''))) {
    errors.phone = 'Enter an Egyptian mobile number, for example 100 123 4567.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!/^(?:\d{14}|(?=[A-Z0-9]{5,12}$)(?=.*[A-Z])[A-Z0-9]+)$/i.test(profile.identity)) {
    errors.identity = 'Enter a 14-digit national ID or a passport ID of 5–12 letters and digits, including a letter.'
  }

  if (!['en', 'ar'].includes(profile.language)) errors.language = 'Choose a communication language.'

  return errors
}
