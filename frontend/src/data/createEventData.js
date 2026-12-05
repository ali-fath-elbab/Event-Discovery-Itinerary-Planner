export const initialFormData = {
  eventTitle: '',
  category: 'concert',
  tagline: '',
  description: '',
  languages: ['arabic', 'english'],
  ageRestriction: 'All Ages',
  eventFormat: 'single',
  eventDate: '',
  doorsOpen: '',
  eventStart: '',
  eventEnd: '',
  venue: '',
  organizerName: '',
  organizerEmail: '',
  legalConfirmation: false,
}

export const initialTicketTiers = [
  {
    id: 'regular',
    name: 'Regular Standing',
    description: 'General standing access',
    badge: '● Available',
    badgeClass: 'bg-green-100 text-green-800',
    price: '',
    quantity: '',
    pricePlaceholder: '450',
    quantityPlaceholder: '800',
  },
  {
    id: 'vip',
    name: 'Golden Circle / VIP',
    description: 'Front-row access and premium seating',
    badge: '● Fast Selling',
    badgeClass: 'bg-orange-100 text-orange-800',
    price: '',
    quantity: '',
    pricePlaceholder: '950',
    quantityPlaceholder: '250',
  },
]

export const categories = [
  { value: 'concert', label: 'Concert' },
  { value: 'comedy', label: 'Standup Comedy' },
  { value: 'festival', label: 'Festival & Carnival' },
  { value: 'theatre', label: 'Art & Theatre' },
  { value: 'nightlife', label: 'Nightlife & DJ' },
  { value: 'sports', label: 'Sports & Fitness' },
]

export const venues = [
  'Cairo International Stadium — Nasr City',
  'Cairo Opera House — Zamalek',
  'Zamalek Theatre',
  'New Cairo Event Hall',
]
