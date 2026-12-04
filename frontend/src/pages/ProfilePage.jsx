import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import cover from '../../../phase-2-archive/assets/IMAGES/Sherine AbdelWahab.jpg'
import avatar from '../../../phase-2-archive/assets/IMAGES/Ar3a.jpg'
import {
  bookings, defaultNotifications, defaultProfile, languages,
  notificationOptions, paymentMethods, profileFields, venues,
} from '../data/profile.js'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { validateProfile } from '../utils/validation.js'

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

function Panel({ id, category, title, compact, children }) {
  return (
    <section id={id} aria-label={title} className={`min-w-0 scroll-mt-24 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${compact ? '' : 'lg:p-8'}`}>
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{category}</p>
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      </header>
      {children}
    </section>
  )
}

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

function ProfileField({ field, value, error, onChange }) {
  const { name, label, type = 'text', autoComplete, prefix, wide } = field
  const id = `profile-${name}`

  return (
    <div className={wide ? 'sm:col-span-2' : 'min-w-0'}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="flex items-stretch overflow-hidden rounded-xl bg-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-400">
        {prefix && <span className="flex items-center bg-slate-200 px-3 text-sm font-bold">{prefix}</span>}
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="w-full min-w-0 px-3 py-3 text-sm outline-none sm:px-4"
        />
      </div>
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  )
}

function PersonalDetails({ profile, onSave }) {
  const [draft, setDraft] = useState(profile)
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')

  function updateField(name, value) {
    setDraft({ ...draft, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setFeedback('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(Object.entries(draft).map(([name, value]) => [name, value.trim()]))
    const violations = validateProfile(details)
    setErrors(violations)

    const firstInvalidField = Object.keys(violations)[0]
    if (firstInvalidField) {
      setFeedback('Check the highlighted fields and try again.')
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus?.()
      return
    }

    try {
      onSave(details)
      setDraft(details)
      setFeedback('Personal details saved.')
    } catch {
      setFeedback('Your details could not be saved. Check that browser storage is available and try again.')
    }
  }

  return (
    <Panel id="personal-info" category="Account Profile" title="Personal Details">
      <p className="text-sm leading-6 text-slate-600">Manage the details you use for ticket bookings and box office collection. This demo stores the details in this browser.</p>
      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {profileFields.map((field) => (
            <ProfileField key={field.name} field={field} value={draft[field.name]} error={errors[field.name]} onChange={updateField} />
          ))}
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Preferred Communication Language</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {languages.map(({ id, name, description }) => (
              <label key={id} className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-100 p-3.5 hover:bg-slate-200">
                <input type="radio" name="language" value={id} checked={draft.language === id} onChange={() => updateField('language', id)} className="size-4 accent-amber-500" />
                <span>
                  <span className="block text-sm font-semibold">{name}</span>
                  <span className="block text-xs text-slate-500">{description}</span>
                </span>
                <span aria-hidden="true" className="ml-auto text-xs font-bold uppercase text-slate-500">{id}</span>
              </label>
            ))}
          </div>
          {errors.language && <p className="mt-1.5 text-sm text-red-700">{errors.language}</p>}
        </fieldset>
        <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
          <p role="status" className="text-sm text-slate-600">{feedback}</p>
          <button className="w-full shrink-0 cursor-pointer rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold shadow-sm hover:bg-amber-300 sm:w-auto">Save Personal Details</button>
        </div>
      </form>
    </Panel>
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

function NotificationToggle({ option, checked, onChange }) {
  const { id, label, description } = option

  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span id={`notification-${id}-description`} className="mt-0.5 block text-xs text-slate-600">{description}</span>
      </span>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          role="switch"
          aria-label={label}
          aria-describedby={`notification-${id}-description`}
          checked={checked}
          onChange={(event) => onChange(id, event.target.checked)}
          className="peer sr-only"
        />
        <span aria-hidden="true" className="h-6 w-11 rounded-full bg-slate-400 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-green-600 peer-checked:after:translate-x-full peer-focus-visible:ring-2 peer-focus-visible:ring-amber-500 peer-focus-visible:ring-offset-2" />
      </span>
    </label>
  )
}

function BookingNotifications() {
  const [preferences, savePreferences] = useLocalStorage('entrada.profile.notifications', defaultNotifications)
  const [error, setError] = useState('')

  function updatePreference(id, checked) {
    try {
      savePreferences({ ...preferences, [id]: checked })
      setError('')
    } catch {
      setError('Your notification preferences could not be saved. Try again when browser storage is available.')
    }
  }

  return (
    <Panel id="notifications" category="Dispatch Preferences" title="Booking Notifications" compact>
      <div className="space-y-4">
        {notificationOptions.map((option) => (
          <NotificationToggle key={option.id} option={option} checked={preferences[option.id]} onChange={updatePreference} />
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </Panel>
  )
}

function TasteProfile() {
  return (
    <Panel id="ticketing-preferences" category="Discovery Engine" title="Taste Profile" compact>
      <div className="flex flex-wrap gap-2">
        {['Live Music', 'Comedy', 'Theater', 'Cultural Events'].map((taste) => (
          <span key={taste} className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">{taste}</span>
        ))}
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold">Preferred Venues in Cairo</h3>
        <ul className="space-y-2">
          {venues.map(({ id, name, detail }) => (
            <li key={id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-100 p-3">
              <div>
                <p className="text-sm font-semibold">{name}</p>
                <p className="text-xs text-slate-600">{detail}</p>
              </div>
              <span aria-hidden="true" className="text-green-700">★</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl bg-slate-100 p-3.5">
        <p className="text-xs text-slate-600">Primary Search District</p>
        <p className="text-sm font-semibold">New Cairo &amp; Tagamoa</p>
      </div>
    </Panel>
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
            <Panel category="Authentication" title="Security & Password">
              <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">Password changes and two-factor authentication require a connected account.</p>
            </Panel>
            <Panel id="payment-methods" category="Instant Checkout" title="Saved Payment Methods">
              <ul className="grid gap-4 sm:grid-cols-2">
                {paymentMethods.map((method) => <PaymentCard key={method.id} method={method} />)}
              </ul>
            </Panel>
            <Panel id="order-history" category="Your Tickets" title="Booking History">
              <ul className="space-y-3">
                {bookings.map((booking) => <BookingRow key={booking.id} booking={booking} />)}
              </ul>
            </Panel>
          </div>
          <aside aria-label="Profile preferences" className="min-w-0 space-y-8 lg:col-span-4">
            <TasteProfile />
            <BookingNotifications />
            <Panel category="Membership" title="Account Management" compact>
              <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
                <h3 className="font-bold">VIP Platinum</h3>
                <p className="text-xs leading-5">Membership includes waived ticketing service fees.</p>
              </div>
            </Panel>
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
