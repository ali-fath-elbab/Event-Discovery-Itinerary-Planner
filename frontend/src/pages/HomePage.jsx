import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, venues } from '../data/venues.js'
import { useAppData } from '../context/AppDataContext.jsx'

const filters = [
  'All Dates',
  'Today',
  'This Weekend',
  'Standup Comedy',
  'Live Music',
  'Sports & Fitness',
]

const FEATURED_EVENT_IDS = ['7', '8']
const HOT_EVENT_IDS = ['8', '1', '7', '6']
const HOT_EVENT_LIMIT = 4

function eventDateValue(event) {
  const timestamp = Date.parse(`${event.dateISO || ''}T23:59:59`)
  return Number.isNaN(timestamp) ? Number.POSITIVE_INFINITY : timestamp
}

function isUpcoming(event) {
  return eventDateValue(event) >= Date.now()
}

function uniqueEvents(events) {
  const seen = new Set()
  return events.filter((event) => {
    const id = String(event.id)
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
}

function buildHotEvents(events, publishedEvents) {
  const recentPublished = publishedEvents
    .filter(isUpcoming)
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  const featuredSeeds = HOT_EVENT_IDS
    .map((id) => events.find((event) => String(event.id) === id))
    .filter(Boolean)
  return uniqueEvents([...recentPublished, ...featuredSeeds]).slice(0, HOT_EVENT_LIMIT)
}

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 group"
      aria-label="ENTRADA home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-xl font-black text-slate-950 shadow-sm transition group-hover:bg-amber-500">
        ▣
      </span>
      <span className="text-xl font-extrabold tracking-tight text-slate-950">
        ENTRADA
      </span>
    </Link>
  )
}

function Header({ search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { activeUser } = useAppData()
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Logo />
          <label className="relative hidden w-72 md:block lg:w-96">
            <span className="absolute left-4 top-2.5 text-gray-400">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              type="search"
              placeholder="Search events, artists, and venues..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs text-slate-800 outline-none transition focus:bg-white focus:ring-2 focus:ring-amber-400"
            />
          </label>
        </div>
        <button
          className="rounded-lg p-2 text-xl lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <nav
          className={`${menuOpen ? 'absolute left-4 right-4 top-[72px] flex' : 'hidden'} flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-sm shadow-xl lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0 lg:shadow-none`}
        >
          <Link
            to="/events"
            className="font-semibold text-gray-600 hover:text-slate-950"
          >
            Events
          </Link>
          <Link
            to="/dashboard"
            className="font-semibold text-gray-600 hover:text-slate-950"
          >
            Dashboard
          </Link>
          <Link
            to="/create-event"
            className="font-semibold text-gray-600 hover:text-slate-950"
          >
            Create Event
          </Link>
          <span className="hidden text-gray-300 lg:inline">|</span>
          <span className="text-gray-500">
            EN <span className="text-gray-300">/</span> AR
          </span>
          <div className="flex items-center gap-2.5 border-t border-gray-100 pt-4 lg:border-0 lg:pt-0">
            <Link
              to={activeUser ? '/profile' : '/login'}
              className="rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500"
            >
              {activeUser?.name || 'Login / Register'}
            </Link>
            <Link
              to="/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-slate-700"
            >
              ♙
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="flex items-baseline gap-3">
        <h2 className="text-2xl font-black tracking-tight text-slate-950">
          {title}
        </h2>
        {subtitle && (
          <span className="hidden text-xs font-medium text-gray-400 sm:inline">
            {subtitle}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
          aria-label={`Previous ${title}`}
        >
          ‹
        </button>
        <button
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
          aria-label={`Next ${title}`}
        >
          ›
        </button>
      </div>
    </div>
  )
}

function HotEvents({ events, publishedEvents }) {
  const hotEvents = useMemo(() => buildHotEvents(events, publishedEvents), [events, publishedEvents])

  return (
    <section>
      <SectionHeading
        title="Hot Events"
        subtitle="High demand performances & top bookings"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {hotEvents.map((event) => (
          <Link
            key={event.id}
            to={`/events/${event.id}`}
            className="group relative aspect-[16/11] overflow-hidden rounded-2xl bg-slate-950 shadow-sm transition-all duration-300 hover:shadow-xl"
          >
            <img
              src={event.image}
              alt={event.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-slate-950">
              {event.badge}
            </span>
            <div className="absolute bottom-3.5 left-3.5 right-3.5">
              <h3 className="font-extrabold leading-snug text-white transition group-hover:text-amber-400">
                {event.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-gray-300">
                {event.dateLabel} | {event.venue}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function UpcomingEvents({ search, events }) {
  const [activeFilter, setActiveFilter] = useState(filters[0])
  const visibleEvents = useMemo(() => {
    const term = search.trim().toLowerCase()
    const today = new Date()
    const todayKey = today.toISOString().slice(0, 10)
    const weekendEnd = new Date(today)
    weekendEnd.setDate(today.getDate() + (today.getDay() === 0 ? 6 : 7 - today.getDay()))

    return events
      .filter(isUpcoming)
      .filter((event) => {
        if (!term) return true
        return event.searchText.includes(term)
      })
      .filter((event) => {
        if (activeFilter === 'All Dates') return true
        if (activeFilter === 'Today') return event.dateISO === todayKey
        if (activeFilter === 'This Weekend') {
          const eventDate = new Date(`${event.dateISO}T23:59:59`)
          return eventDate >= today && eventDate <= weekendEnd
        }
        if (activeFilter === 'Standup Comedy') return event.category === 'Comedy'
        if (activeFilter === 'Live Music') return event.category === 'Concerts'
        return event.category === 'Sports'
      })
      .sort((a, b) => eventDateValue(a) - eventDateValue(b))
  }, [activeFilter, events, search])
  return (
    <section>
      <SectionHeading
        title="Upcoming Events"
        subtitle="Reserve ahead for the most anticipated Cairo & Giza concerts"
      />
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${activeFilter === filter ? 'bg-slate-950 text-white' : 'border border-gray-200 bg-white text-slate-700 hover:border-gray-400'}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => (
          <article
            key={event.id || event.title}
            className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-xl"
          >
            <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-900 shadow-sm">
                {event.dateLabel}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="mb-1 font-bold leading-snug text-slate-950 group-hover:text-amber-500">
                  {event.title}
                </h3>
                <p className="mb-0.5 text-xs font-medium text-gray-400">
                  {event.dateLabel}
                </p>
                <p className="mb-3 text-xs font-medium text-gray-500">
                  {event.venue}
                </p>
                <div className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Price: {event.priceValue}
                </div>
              </div>
              <Link
                to={`/events/${event.id}`}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gray-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition group-hover:bg-amber-400 group-hover:text-slate-950"
              >
                Select Tickets →
              </Link>
            </div>
          </article>
        ))}
      </div>
      {visibleEvents.length === 0 && (
        <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
          No events match “{search}”.
        </p>
      )}
      <div className="mt-8 flex justify-center">
        <Link
          to="/events"
          className="rounded-full border border-gray-200 bg-white px-6 py-2.5 text-xs font-bold text-slate-800 shadow-sm hover:bg-gray-50"
        >
          Show All Events ↓
        </Link>
      </div>
    </section>
  )
}

function HomePage() {
  const { events, publishedEvents } = useAppData()
  const [search, setSearch] = useState('')
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const featuredEvents = useMemo(
    () => FEATURED_EVENT_IDS
      .map((id) => events.find((event) => String(event.id) === id))
      .filter(Boolean),
    [events],
  )
  const featured = featuredEvents[featuredIndex] || featuredEvents[0]
  const moveFeatured = (step) => {
    setFeaturedIndex((current) => (current + step + featuredEvents.length) % featuredEvents.length)
  }

  if (!featured) return null

  return (
    <div className="min-h-screen">
      <Header search={search} setSearch={setSearch} />
      <main className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-3xl border border-gray-200/80 bg-[#f8f9fa] p-6 shadow-sm md:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
                ✦ FEATURED SPOTLIGHT
              </span>
              <h1 className="mb-4 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
                {featured.title}
              </h1>
              <div className="mb-6 space-y-2 text-xs sm:text-sm">
                <p className="font-semibold text-slate-700">
                  ◷ &nbsp;{featured.dateLabel}
                </p>
                <p className="font-medium text-gray-500">⌖ &nbsp;{featured.venue}</p>
              </div>
              <div className="mb-8 flex w-fit items-center gap-3.5 rounded-2xl border border-gray-200/80 bg-white px-4 py-3 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-slate-100 text-xs font-black">
                  C
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    ORGANIZED BY
                  </p>
                  <p className="text-xs font-bold text-slate-900">Creativity</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to={`/events/${featured.id}`}
                  className="rounded-full bg-amber-400 px-7 py-3 text-xs font-bold text-slate-950 shadow-sm hover:bg-amber-500 sm:text-sm"
                >
                  ▣ &nbsp; Book Now
                </Link>
                <Link
                  to={`/events/${featured.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-950 sm:text-sm"
                >
                  More Info ›
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="group relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover"
                  />
                  <button
                    onClick={() => moveFeatured(-1)}
                    className="absolute left-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-white"
                    aria-label="Previous featured event"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => moveFeatured(1)}
                    className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-white"
                    aria-label="Next featured event"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {featuredEvents.map((event) => (
                      <span
                        key={event.id}
                        className={`h-1.5 w-1.5 rounded-full ${featuredIndex === featuredEvents.indexOf(event) ? 'bg-amber-400' : 'bg-white/70'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <HotEvents events={events} publishedEvents={publishedEvents} />
        <UpcomingEvents search={search} events={events} />
        <section>
          <SectionHeading
            title="Explore Top Categories For Fun Things To Do"
            subtitle="Curated experiences categorized for effortless Cairo weekend plans"
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                to="/events"
                key={category.name}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-900 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between text-sm font-bold text-white">
                    <span>{category.name}</span>
                    <span className="text-gray-400 group-hover:text-amber-400">
                      ›
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-gray-300">
                    {category.count} Events
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section id="venues-section">
          <SectionHeading
            title="Venues"
            subtitle="Explore top Egyptian performance halls & arenas"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {venues.map((venue) => (
              <Link
                to="/events"
                key={venue.name}
                className="group relative aspect-[16/11] overflow-hidden rounded-2xl bg-slate-950 shadow-sm transition hover:shadow-xl"
              >
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-950/90 px-4 py-3 text-xs font-bold text-white sm:text-sm">
                  <span>{venue.name}</span>
                  <span className="text-gray-400 group-hover:text-amber-400">›</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="relative overflow-hidden rounded-3xl border border-amber-200/60 bg-gradient-to-b from-[#fffdf5] via-[#fff9e6] to-[#fef0c7]/80 p-10 text-center shadow-sm sm:p-14 md:p-16">
          <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-200/80 bg-white text-xl shadow-sm">
            ♙
          </div>
          <h2 className="relative mb-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
            Login Or Signup To Gain Additional Benefits
          </h2>
          <p className="relative mx-auto mb-8 max-w-xl text-xs leading-relaxed text-gray-600 sm:text-sm">
            Get your own personal profile, follow artists you love, store your
            e-tickets safely, and receive exclusive priority access to hot Cairo
            events.
          </p>
          <Link
            to="/register"
            className="relative inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-3 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-slate-950 hover:text-white sm:text-sm"
          >
            Login / Signup →
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-gray-100 bg-white pb-12 pt-16 text-xs text-gray-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-gray-100 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Logo />
            <p className="max-w-sm leading-relaxed">
              Your premier ticketing destination for live concerts, theater, sports,
              and cultural entertainment.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-2">
            <h4 className="font-bold uppercase tracking-wider text-slate-900">
              Tickets on Sale
            </h4>
            <Link className="block hover:text-slate-950" to="/events">
              All Tickets on Sale
            </Link>
            <Link className="block hover:text-slate-950" to="/events">
              Hot Events
            </Link>
          </div>
          <div className="space-y-3 lg:col-span-2">
            <h4 className="font-bold uppercase tracking-wider text-slate-900">
              Company
            </h4>
            <p>About Us</p>
            <p>Contact Us</p>
            <p>FAQs</p>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5">
              <h4 className="mb-1 font-bold uppercase tracking-wider text-slate-900">
                Need some help?
              </h4>
              <p className="mb-4">
                Contact our team anytime for dedicated ticket assistance.
              </p>
              <a
                href="tel:16826"
                className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 font-semibold text-slate-800"
              >
                ☎ Call Center
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-gray-400 sm:flex-row">
          <p>© ENTRADA 2026 - All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default HomePage
