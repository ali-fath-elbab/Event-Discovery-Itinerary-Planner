import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import cover from '../../../phase-2-archive/assets/IMAGES/Sherine AbdelWahab.jpg'
import avatar from '../../../phase-2-archive/assets/IMAGES/Ar3a.jpg'
import PersonalDetails from '../components/profile/PersonalDetails.jsx'
import ProfilePanel from '../components/profile/ProfilePanel.jsx'
import { BookingNotifications, TasteProfile } from '../components/profile/ProfilePreferences.jsx'
import { bookings, defaultProfile, paymentMethods } from '../data/profile.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

const sections = [
  { id: 'personal-info', label: 'Personal Info & Security' },
  { id: 'ticketing-preferences', label: 'Ticketing Preferences & Venues' },
  { id: 'payment-methods', label: 'Saved Payment Methods & Meeza' },
  { id: 'notifications', label: 'Notification Settings' },
  { id: 'order-history', label: 'Order History' },
]

const stats = [
  { label: 'Events Attended', count: 24 },
  { label: 'Saved Watchlist', count: 12 },
  { label: 'Active Tickets', count: 3, accent: true },
]

function ProfileHero({ profile }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative h-48 sm:h-64">
        <img src={cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
      </div>
      <div className="relative px-5 pb-8 sm:px-8">
        <div className="-mt-16 flex flex-col gap-5 sm:-mt-28 sm:flex-row sm:items-start">
          <img src={avatar} alt="" className="size-28 shrink-0 rounded-2xl bg-slate-200 object-cover shadow-md ring-4 ring-white sm:size-36" />
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 sm:pt-28 lg:flex-row lg:items-end">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-extrabold tracking-tight wrap-anywhere sm:text-3xl">{profile.fullName}</h1>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">VIP Platinum Tier</span>
              </div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                <span className="min-w-0 wrap-anywhere">{profile.email}</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-slate-400" />
                <span>Member since March 2024</span>
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-2 lg:shrink-0">
              {stats.map(({ label, count, accent }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse rounded-xl bg-white px-1 py-2 text-center shadow-sm sm:px-4">
                  <dt className="text-xs text-slate-500">{label}</dt>
                  <dd className={`text-xl font-extrabold sm:text-2xl ${accent ? 'text-amber-700' : ''}`}>{count}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProfileNavigation() {
  const { hash } = useLocation()
  const activeSection = hash.slice(1) || sections[0].id

  useEffect(() => {
    if (hash) document.getElementById(activeSection)?.scrollIntoView()
  }, [activeSection, hash])

  return (
    <nav aria-label="Profile sections" className="overflow-x-auto pb-1">
      <div className="flex w-max min-w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
        {sections.map(({ id, label }) => (
          <Link
            key={id}
            to={`#${id}`}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => {
              if (hash === `#${id}`) document.getElementById(id)?.scrollIntoView()
            }}
            className="whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 aria-[current=location]:bg-slate-900 aria-[current=location]:text-white sm:text-sm"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

function PaymentCard({ method }) {
  const { badge, brand, detail, id, issuer, logo, name, note } = method

  return (
    <li className="flex min-h-40 flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-linear-to-br from-slate-100 to-slate-200/70 p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className={`mb-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${id === 'meeza' ? 'bg-amber-400' : 'bg-white text-slate-600'}`}>{badge}</span>
          <h3 className="font-bold">{name}</h3>
          <p className="text-xs text-slate-600">{issuer}</p>
        </div>
        {logo ? (
          <img src={logo} alt="" className="size-10 shrink-0 rounded-full object-cover shadow-sm" />
        ) : (
          <span aria-hidden="true" className="rounded-lg bg-white px-2 py-1 text-xs font-black tracking-wide shadow-sm">{brand}</span>
        )}
      </div>
      <div>
        <p className="font-mono text-sm font-bold tracking-wider">{detail}</p>
        <p className="text-xs text-slate-600">{note}</p>
      </div>
    </li>
  )
}

function BookingRow({ booking }) {
  const { id, event, venue, date, displayDate, tickets, total, status } = booking

  return (
    <li className="flex flex-col justify-between gap-3 rounded-xl bg-slate-100 p-4 sm:flex-row sm:items-center">
      <div>
        <h3 className="font-semibold">{event}</h3>
        <p className="text-sm text-slate-600">{venue} • <time dateTime={date}>{displayDate}</time></p>
        <p className="mt-1 text-xs text-slate-600">{id} • {tickets} {tickets === 1 ? 'ticket' : 'tickets'}</p>
      </div>
      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
        <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800">{status}</span>
        <span className="text-sm font-bold">{total}</span>
      </div>
    </li>
  )
}

export default function ProfilePage() {
  const [profile, saveProfile] = useLocalStorage('entrada.profile.details', defaultProfile)

  return (
    <>
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <ProfileHero profile={profile} />
        <ProfileNavigation />
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-8">
            <PersonalDetails profile={profile} onSave={saveProfile} />
            <ProfilePanel category="Authentication" title="Security & Password">
              <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">Password changes and two-factor authentication require a connected account.</p>
            </ProfilePanel>
            <ProfilePanel id="payment-methods" category="Instant Checkout" title="Saved Payment Methods">
              <ul className="grid gap-4 sm:grid-cols-2">
                {paymentMethods.map((method) => <PaymentCard key={method.id} method={method} />)}
              </ul>
            </ProfilePanel>
            <ProfilePanel id="order-history" category="Your Tickets" title="Booking History">
              <ul className="space-y-3">
                {bookings.map((booking) => <BookingRow key={booking.id} booking={booking} />)}
              </ul>
            </ProfilePanel>
          </div>
          <aside aria-label="Profile preferences" className="min-w-0 space-y-8 lg:col-span-4">
            <TasteProfile />
            <BookingNotifications />
            <ProfilePanel category="Membership" title="Account Management" compact>
              <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
                <h3 className="font-bold">VIP Platinum</h3>
                <p className="text-xs leading-5">Membership includes waived ticketing service fees.</p>
              </div>
            </ProfilePanel>
          </aside>
        </div>
      </main>
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-4 py-8 text-xs text-slate-600 sm:px-6 lg:px-8">
          <Link to="/" className="text-sm font-extrabold text-slate-900">ENTRADA</Link>
          <p>© ENTRADA 2026. All rights reserved.</p>
          <a href="tel:16826" className="underline">Call Center · 16826</a>
        </div>
      </footer>
    </>
  )
}
