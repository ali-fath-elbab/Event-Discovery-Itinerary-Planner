import walletLogo from '../../../phase-2-archive/assets/IMAGES/vodafon cash.png'

export const defaultProfile = {
  fullName: 'Sherine Abdel Wahab',
  birthDate: '1994-08-14',
  phone: '100 123 4567',
  email: 'sherine.abdelwahab@cairocreative.eg',
  identity: '29408140102938',
  language: 'en',
}

export const profileFields = [
  { name: 'fullName', label: 'Full Name (as per ID / Passport)', autoComplete: 'name' },
  { name: 'birthDate', label: 'Date of Birth', type: 'date', autoComplete: 'bday' },
  { name: 'phone', label: 'Egyptian Mobile Number', type: 'tel', autoComplete: 'tel-national', prefix: '+20' },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { name: 'identity', label: 'Egyptian National ID (14 Digits) / Passport ID', wide: true },
]

export const languages = [
  { id: 'en', name: 'English', description: 'Interface & Receipts' },
  { id: 'ar', name: 'العربية', description: 'الواجهة والتذاكر' },
]

export const notificationOptions = [
  { id: 'whatsapp', label: 'Instant WhatsApp QR Dispatch', description: 'Receive entry barcodes on WhatsApp after payment.' },
  { id: 'sms', label: 'SMS Day-of-Show Reminders', description: 'Gate opening alerts, traffic updates and parking information.' },
  { id: 'earlyBird', label: 'Early Bird Concert Alerts', description: 'Hear about presales for concerts in Greater Cairo.' },
  { id: 'weekend', label: 'ENTRADA Weekend Curator', description: 'Weekly digest of nightlife, galleries and comedy.' },
]

export const defaultNotifications = {
  whatsapp: true,
  sms: true,
  earlyBird: true,
  weekend: true,
}

export const paymentMethods = [
  { id: 'meeza', name: 'Meeza National Debit', issuer: 'National Bank of Egypt (NBE)', badge: 'Default Method', brand: 'MEEZA', detail: '•••• •••• •••• 9012', note: 'Exp 11/28' },
  { id: 'mastercard', name: 'CIB Titanium Mastercard', issuer: 'Commercial International Bank', badge: 'Credit Card', brand: 'MC', detail: '•••• •••• •••• 5678', note: 'Exp 06/27' },
  { id: 'vodafone', name: 'Vodafone Cash Wallet', issuer: 'Direct Mobile Billing', badge: 'E-Wallet Linked', logo: walletLogo, detail: '+20 100 ••• 4567', note: 'Instant OTP Authorization' },
]

export const bookings = [
  { id: 'ENT-89210', event: 'Playcrowd: Vol. 02', venue: 'Teatro 90', date: '2026-10-23', displayDate: '23 Oct 2026', tickets: 2, total: '1,500 EGP', status: 'Confirmed' },
  { id: 'ENT-77341', event: 'Cairo Jazz Club Night', venue: 'Cairo Jazz Club 610', date: '2026-10-17', displayDate: '17 Oct 2026', tickets: 1, total: '750 EGP', status: 'Attended' },
]

export const venues = [
  { id: 'teatro', name: 'Teatro 90', detail: 'New Cairo • 8 bookings' },
  { id: 'jazz', name: 'Cairo Jazz Club 610', detail: 'Sheikh Zayed • 6 bookings' },
  { id: 'gem', name: 'Grand Egyptian Museum', detail: 'Giza Plateau • 4 bookings' },
]
