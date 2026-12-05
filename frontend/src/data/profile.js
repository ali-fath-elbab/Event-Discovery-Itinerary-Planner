export const defaultProfile = {
  fullName: 'Sherine Abdel Wahab',
  birthDate: '1994-08-14',
  phone: '100 123 4567',
  email: 'sherine.abdelwahab@cairocreative.eg',
  identity: '29408140102938',
  language: 'en',
}

export const defaultPreferences = {
  whatsapp: true,
  sms: true,
  earlyBird: true,
  weekend: false,
  twoFactor: true,
  district: 'New Cairo & Tagamoa',
  defaultPayment: 'meeza',
  paymentMethods: [],
  paymentMethodsInitialized: false,
}

export const bookings = [
  {
    id: 'ENT-89210',
    event: 'Playcrowd: Vol. 02',
    venue: 'Teatro 90',
    date: '2026-10-23',
    displayDate: '23 Oct 2026',
    tickets: 2,
    total: '1,500 EGP',
    status: 'Confirmed',
  },
  {
    id: 'ENT-77341',
    event: 'Cairo Jazz Club Night',
    venue: 'Cairo Jazz Club 610',
    date: '2026-10-17',
    displayDate: '17 Oct 2026',
    tickets: 1,
    total: '750 EGP',
    status: 'Attended',
  },
]
