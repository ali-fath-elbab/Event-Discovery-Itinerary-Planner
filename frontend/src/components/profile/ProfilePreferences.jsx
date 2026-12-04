import { useState } from 'react'
import { defaultNotifications, notificationOptions, venues } from '../../data/profile.js'
import useLocalStorage from '../../hooks/useLocalStorage.js'
import ProfilePanel from './ProfilePanel.jsx'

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

export function BookingNotifications() {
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
    <ProfilePanel id="notifications" category="Dispatch Preferences" title="Booking Notifications" compact>
      <div className="space-y-4">
        {notificationOptions.map((option) => (
          <NotificationToggle key={option.id} option={option} checked={preferences[option.id]} onChange={updatePreference} />
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </ProfilePanel>
  )
}

export function TasteProfile() {
  return (
    <ProfilePanel id="ticketing-preferences" category="Discovery Engine" title="Taste Profile" compact>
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
    </ProfilePanel>
  )
}
