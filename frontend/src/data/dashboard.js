export const attendanceByYear = {
  2025: [1, 2, 1, 2, 2, 3, 2, 3, 2, 4, 2, 1],
  2026: [1, 2, 2, 3, 2, 1, 2, 3, 4, 6, 3, 2],
}

export const categoryBreakdown = [
  { name: 'Comedy', percentage: 39, color: '#F59E0B' },
  { name: 'Concerts', percentage: 29, color: '#10B981' },
  { name: 'Festivals', percentage: 19, color: '#06B6D4' },
  { name: 'Art & Theatre', percentage: 11, color: '#8B5CF6' },
  { name: 'Sports & Fitness', percentage: 2, color: '#F97316' },
]

export const totalAttendedEvents = 24

export const bookings = [
  {
    id: 'ENT-89210',
    title: '20 Years of Ramy Sabry',
    date: 'Nov 6, 2026',
    time: '09:00 PM',
    shortDate: 'Nov 6',
    venue: 'El Arena',
    image: '/assets/IMAGES/Ramy Sabry home.jpg',
    status: 'Confirmed & E-ticket Issued',
    tier: '2x Golden Circle',
    allocationLabel: 'Seats Allocated',
    allocation: 'Row G, 14-15',
    total: 1560,
    action: 'View E-Ticket (QR)',
  },
  {
    id: 'ENT-77341',
    title: 'Amr Diab Live!',
    date: 'Dec 5, 2026',
    time: '08:00 PM',
    shortDate: 'Dec 5',
    venue: 'Al Manara Arena, Tagamoa',
    image: '/assets/IMAGES/Amr Diab.jpg',
    status: 'Confirmed',
    tier: '1x VIP Tier',
    allocationLabel: 'Lounge Access',
    allocation: 'Ramses Lounge Included',
    total: 2500,
    action: 'View E-Ticket',
  },
  {
    id: 'ENT-66412',
    title: 'Cairo Jazz Festival 2026',
    date: 'Dec 4, 2026',
    time: '07:30 PM',
    shortDate: 'Dec 4',
    venue: 'AUC Tahrir Cultural Center',
    image: '/assets/IMAGES/Cario Jazz.jpg',
    status: 'Confirmed',
    tier: '2x Standard',
    allocationLabel: 'Seats Allocated',
    allocation: 'Block B, 21-22',
    total: 1000,
    action: 'View E-Ticket',
  },
  {
    id: 'ENT-55108',
    title: 'Omar Khairat & Symphony',
    date: 'Nov 22, 2026',
    time: '08:00 PM',
    shortDate: 'Nov 22',
    venue: 'Cairo Opera House Main Stage',
    image: '/assets/IMAGES/Omar Khairat.jpg',
    status: 'Confirmed',
    tier: '1x Premium',
    allocationLabel: 'Seats Allocated',
    allocation: 'Row C, 08',
    total: 1360,
    action: 'View E-Ticket',
  },
]

export const savedEvents = [
  {
    id: 'aziz-maraka',
    title: 'E7kky Festival',
    date: 'Nov 11, 2026',
    venue: 'Cairo Jazz Club 610',
    price: 900,
    image: '/assets/IMAGES/Aziz.jpg',
  },
  {
    id: 'omar-khairat',
    title: 'Omar Khairat & Symphony',
    date: 'Nov 22, 2026',
    venue: 'Cairo Opera House Main Stage',
    price: 900,
    image: '/assets/IMAGES/Omar Khairat.jpg',
  },
  {
    id: 'cairo-jazz',
    title: 'Cairo Jazz Festival 2026',
    date: 'Dec 4, 2026',
    venue: 'AUC Tahrir Cultural Center',
    price: 500,
    image: '/assets/IMAGES/Cario Jazz.jpg',
  },
]
