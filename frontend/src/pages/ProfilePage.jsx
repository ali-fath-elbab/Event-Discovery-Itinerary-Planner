import { useEffect, useRef, useState } from 'react'
import PersonalDetails from '../components/profile/PersonalDetails.jsx'
import ProfileAccount from '../components/profile/ProfileAccount.jsx'
import ProfileFooter from '../components/profile/ProfileFooter.jsx'
import ProfileHero from '../components/profile/ProfileHero.jsx'
import ProfileNavbar from '../components/profile/ProfileNavbar.jsx'
import ProfilePayments from '../components/profile/ProfilePayments.jsx'
import ProfilePreferences from '../components/profile/ProfilePreferences.jsx'
import ProfileSections from '../components/profile/ProfileSections.jsx'
import ProfileSecurity from '../components/profile/ProfileSecurity.jsx'
import ProfileTastes from '../components/profile/ProfileTastes.jsx'
import useProfileStorage from '../components/profile/useProfileStorage.js'
import { bookings, defaultPreferences, defaultProfile } from '../data/profile.js'
import './ProfilePage.css'

export default function ProfilePage({ showChrome = true }) {
  const [profile, saveProfile] = useProfileStorage('entrada.profile.details', defaultProfile)
  const [preferences, savePreferences] = useProfileStorage('entrada.profile.notifications', defaultPreferences)
  const [dialog, setDialog] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (dialog && !dialogRef.current.open) dialogRef.current.showModal()
  }, [dialog])

  function changePreference(name, value) {
    try {
      savePreferences({ ...preferences, [name]: value })
    } catch {
      setDialog({ title: 'Preferences could not be saved', message: 'Check that browser storage is available and try again.' })
    }
  }

  function showMockAction(title) {
    setDialog({ title, message: 'This action is simulated in the Profile demo.' })
  }

  function exportBookings() {
    const file = new Blob([JSON.stringify(bookings, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'entrada-ticket-archive.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="entrada-profile min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" precedence="profile" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" precedence="profile" />

      {showChrome && <ProfileNavbar />}
      <main id="main-content" className="w-full flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <ProfileHero profile={profile} />
          <ProfileSections onHistory={() => setDialog({ title: 'Order History & Invoices', history: true })} />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-8 lg:col-span-8">
              <PersonalDetails profile={profile} onSave={saveProfile} />
              <ProfileSecurity email={profile.email} twoFactor={preferences.twoFactor} onTwoFactorChange={(value) => changePreference('twoFactor', value)} />
              <ProfilePayments defaultPayment={preferences.defaultPayment} onDefaultChange={(value) => changePreference('defaultPayment', value)} onMock={showMockAction} />
            </div>

            <aside className="flex flex-col gap-8 lg:col-span-4">
              <ProfileTastes
                district={preferences.district}
                onChangeDistrict={() => setDialog({ title: 'Primary Search District', editDistrict: true })}
                onMock={showMockAction}
              />
              <ProfilePreferences preferences={preferences} onChange={changePreference} />
              <ProfileAccount onExport={exportBookings} onMock={showMockAction} />
            </aside>
          </div>
        </div>
      </main>
      {showChrome && <ProfileFooter onMock={showMockAction} />}

      <dialog ref={dialogRef} aria-label={dialog?.title} onClose={() => setDialog(null)} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-lg backdrop:bg-black/50">
        {dialog && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">{dialog.title}</h2>
            {dialog.message && <p className="text-sm text-slate-600">{dialog.message}</p>}
            {dialog.history && (
              <ul className="space-y-3">
                {bookings.map((booking) => (
                  <li key={booking.id} className="rounded-xl bg-slate-100 p-3 text-sm">
                    <p className="font-semibold">{booking.event}</p>
                    <p>{booking.id} · {booking.displayDate} · {booking.total}</p>
                  </li>
                ))}
              </ul>
            )}
            {dialog.editDistrict && (
              <form onSubmit={(event) => {
                event.preventDefault()
                const district = new FormData(event.currentTarget).get('district').trim()
                if (!district) return
                dialogRef.current.close()
                changePreference('district', district)
              }} className="space-y-3">
                <label className="block text-sm font-semibold">
                  District
                  <input name="district" defaultValue={preferences.district} required className="mt-1 block w-full rounded-xl bg-slate-100 p-3" />
                </label>
                <button className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold">Save</button>
              </form>
            )}
            <form method="dialog">
              <button autoFocus className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold">Close</button>
            </form>
          </div>
        )}
      </dialog>
    </div>
  )
}
