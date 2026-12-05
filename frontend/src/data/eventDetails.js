import {
  formatCurrency,
  formatLongDate,
  parsePriceBounds,
  shiftClockTime,
} from '../utils/formatters.js'

const CATEGORY_PROFILE = {
  Concerts: {
    note: 'Live Music Performance',
    runtime: '120 min (approx.)',
    language: 'Arabic',
    minAge: '12 Years & Older',
    guest: 'Special Guest',
    guestRole: 'To Be Announced',
    band: 'Live Music Band',
    bandRole: 'An Electrifying Live Musical Experience',
    icon: 'music_note',
  },
  Comedy: {
    note: 'Stand-up Comedy',
    runtime: '90 min (approx.)',
    language: 'Arabic',
    minAge: '16 Years & Older',
    guest: 'Secret Guest Band',
    guestRole: 'Special Comedy Illustrations',
    band: 'Open Mic Booker',
    bandRole: 'Playground Comedy Showcase',
    icon: 'sentiment_very_satisfied',
  },
  Nightlife: {
    note: 'Nightlife Experience',
    runtime: '180 min (approx.)',
    language: 'Arabic & English',
    minAge: '21 Years & Older',
    guest: 'Resident DJ',
    guestRole: 'To Be Announced',
    band: 'Live Performance',
    bandRole: 'An Unforgettable Night of Music',
    icon: 'nightlife',
  },
  'Art & Theatre': {
    note: 'Theatre Performance',
    runtime: '110 min (approx.)',
    language: 'Arabic',
    minAge: '8 Years & Older',
    guest: 'Supporting Cast',
    guestRole: 'To Be Announced',
    band: 'Live Orchestra',
    bandRole: 'An Enchanting Theatrical Experience',
    icon: 'theater_comedy',
  },
  Festivals: {
    note: 'Live Festival',
    runtime: 'All Day Festival',
    language: 'Arabic & English',
    minAge: 'All Ages Welcome',
    guest: 'Featured Artist',
    guestRole: 'To Be Announced',
    band: 'Festival Lineup',
    bandRole: 'Multiple Live Acts Across the Day',
    icon: 'festival',
  },
  Sports: {
    note: 'Live Sports Event',
    runtime: '150 min (approx.)',
    language: 'Arabic & English',
    minAge: 'All Ages Welcome',
    guest: 'Special Guest',
    guestRole: 'To Be Announced',
    band: 'Event Hosts',
    bandRole: 'A High-Energy Live Atmosphere',
    icon: 'stadium',
  },
}

const OVERRIDES = {
  1: {
    heroSubtitle: 'Angham: A rose at the opera & Special Guests',
    description:
      'Angham brings one of the most beloved voices in the Arab world to the New Capital Opera House for an evening of timeless music and unforgettable emotion.',
    longDescription:
      'Experience an iconic live performance by Angham, celebrating a career of unforgettable songs and milestones. Joined by special guests, this concert promises an extraordinary night of music, memories, and world-class production.',
    aboutHeading: 'An Iconic Voice, One Unforgettable Night',
    organizer: 'New Capital Opera House',
    runtime: '120 min (approx.)',
  },
  7: {
    heroSubtitle: '20 Years of Ramy Sabry & Special Guests',
    showNote: '120 Minutes Non-Stop Show',
    secondaryNote: 'Arabic Performance',
    description:
      'Celebrating two decades of music, memories, and milestones, Arab Icon Ramy Sabry marks 20 years of an extraordinary musical journey with a night dedicated to the songs that shaped it.',
    longDescription:
      'Celebrate two decades of music, memories, and unforgettable hits with Egyptian superstar Ramy Sabry. Join us for a spectacular live concert featuring the songs that shaped his musical journey and made him one of Egypt’s most beloved artists.',
    extraParagraph:
      'Experience an extraordinary night filled with emotion, energy, and your favorite hits, celebrating 20 years of musical excellence with special guests and an unforgettable live performance.',
    aboutHeading: 'Two Decades of Music in One Night',
    organizer: 'Creativity',
    runtime: '120 min (approx.)',
    performers: [
      {
        name: 'Ramy Sabry',
        role: 'Celebrated Egyptian Singer',
        icon: 'mic',
        tone: 'amber',
      },
      {
        name: 'Special Guest',
        role: 'To Be Announced',
        icon: 'music_note',
        tone: 'emerald',
      },
      {
        name: 'Live Music Band',
        role: 'An Electrifying Live Musical Experience',
        icon: 'theater_comedy',
        tone: 'slate',
      },
    ],
  },
  8: {
    heroSubtitle: 'Amr Diab Live! & Special Guests',
    description:
      'Egyptian superstar Amr Diab lights up Al Manara Arena for a spectacular night of chart-topping hits and unforgettable live moments.',
    aboutHeading: 'A Mega Event You Cannot Miss',
    organizer: 'Al Manara Arena',
    runtime: '150 min (approx.)',
  },
  9: {
    heroSubtitle: 'Comedy Night with Jimmy & Friends',
    showNote: '90 Minutes of Laughter',
    secondaryNote: 'Stand-up Comedy',
    description:
      'Cairo’s hottest underground stand-up showcase returns for an explosive night of sharp observational comedy from its most exciting local acts.',
    aboutHeading: 'The Stage Is Set for Cairo’s Raw Comedy Phenomenon',
    organizer: 'Cairo Jazz Club 610',
    runtime: '90 min (approx.)',
  },
}

export function buildEventDetails(event) {
  const profile = CATEGORY_PROFILE[event.category] ?? CATEGORY_PROFILE.Concerts
  const override = OVERRIDES[event.id] ?? {}
  const [minPrice, maxPrice] = parsePriceBounds(event.priceValue)
  const midpoint = Math.round((minPrice + maxPrice) / 2 / 50) * 50
  const midPrice =
    maxPrice > minPrice
      ? Math.min(maxPrice, Math.max(minPrice + 50, midpoint))
      : minPrice
  const time = event.time ?? '08:00 PM'
  const doors = shiftClockTime(time, -1)
  const venueFilter = event.venueFilter ?? event.venue
  const area = event.venue.includes(',')
    ? event.venue.split(',').slice(1).join(',').trim()
    : 'Cairo, Egypt'
  const headline = event.title.split(':')[0].trim()

  const tiers = [
    {
      id: 'tier1',
      name: 'Regular Standing / Mezzanine',
      tag: 'Standard',
      price: minPrice,
      icon: 'directions_walk',
      tone: 'slate',
      status: 'Available',
      statusTone: 'emerald',
      note: 'Free seating zone',
      description: `General Admission access to ${venueFilter}. Unreserved open standing and elevated sightline.`,
    },
    {
      id: 'tier2',
      name: 'Golden Circle / Silver Seated',
      tag: 'Reserved Seat',
      price: midPrice,
      icon: 'chair',
      tone: 'amber',
      popular: true,
      status: 'Only 18 Seats Left',
      statusTone: 'orange',
      note: 'Numbered rows',
      description: `Guaranteed theater seat in the central tier closer to the stage. Optimum viewing angle for the ${event.category.toLowerCase()} performance.`,
    },
    {
      id: 'tier3',
      name: 'VIP Stage Front & Lounge Access',
      tag: 'VIP Premium',
      price: maxPrice,
      icon: 'star',
      tone: 'amber',
      status: 'Limited Capacity',
      statusTone: 'orange',
      note: 'VIP Lounge pass',
      description:
        'Front row table seating, fast-track entrance, complimentary welcome drink, and exclusive lounge access.',
    },
  ]

  const facts = [
    { label: 'Show Runtime', value: override.runtime ?? profile.runtime },
    { label: 'Intermission', value: '15-Minute Break' },
    { label: 'Doors Opening', value: `${doors} Sharp` },
    { label: 'Language', value: override.language ?? profile.language },
    { label: 'Minimum Age', value: profile.minAge, emphasis: true },
  ]

  const performers = override.performers ?? [
    { name: headline, role: 'Headlining Artist', icon: 'mic', tone: 'amber' },
    {
      name: profile.guest,
      role: profile.guestRole,
      icon: 'music_note',
      tone: 'emerald',
    },
    {
      name: profile.band,
      role: profile.bandRole,
      icon: profile.icon,
      tone: 'slate',
    },
  ]

  return {
    categoryLabel:
      event.category === 'Concerts' ? 'Concerts & Comedy' : event.category,
    heroSubtitle:
      event.tagline || override.heroSubtitle || `${event.title} & Special Guests`,
    showNote: override.showNote ?? profile.note,
    secondaryNote: override.secondaryNote ?? 'Live in Cairo',
    organizer: override.organizer ?? `${venueFilter} Official`,
    description:
      event.description ||
      override.description ||
      `${event.title} is coming to ${venueFilter} for an unforgettable night of ${profile.note.toLowerCase()}. Join us for world-class entertainment, a vibrant atmosphere, and memories that will last long after the final encore.`,
    longDescription:
      override.longDescription ??
      `Get ready for ${event.title} at ${venueFilter}. This ${event.category.toLowerCase()} experience brings together an exceptional lineup, a carefully curated production, and the energy of a live audience. Whether you are a longtime fan or discovering it for the first time, this is a night you will not want to miss.`,
    extraParagraph: override.extraParagraph ?? '',
    aboutHeading: override.aboutHeading ?? `${event.title}: An Unforgettable Night`,
    eventDateLabel: formatLongDate(event.dateISO),
    eventTimeLabel: `${time} (Doors at ${doors})`,
    venueHeading: venueFilter,
    venueAreaLabel: `${area} • View Map`,
    priceRangeLabel: `${formatCurrency(minPrice)} - ${formatCurrency(maxPrice)}`,
    tiers: event.ticketTiers?.length
      ? event.ticketTiers.map((tier) => ({
          ...tiers[0],
          ...tier,
          tag: tier.badge || 'Available',
        }))
      : tiers,
    facts,
    performers,
    venueTitle: `${venueFilter} Auditorium & Tier Layout`,
    venueDescription: `Situated at ${event.venue}, this venue offers a carefully designed layout with clear sightlines and easy access to every tier.`,
    rulesDescription: `Please review the following organizer requirements prior to arriving at ${venueFilter}.`,
  }
}

export function getRelatedEvents(event, allEvents, limit = 3) {
  const sameCategory = allEvents.filter(
    (item) => item.id !== event.id && item.category === event.category,
  )
  const others = allEvents.filter(
    (item) => item.id !== event.id && item.category !== event.category,
  )
  return [...sameCategory, ...others].slice(0, limit)
}
