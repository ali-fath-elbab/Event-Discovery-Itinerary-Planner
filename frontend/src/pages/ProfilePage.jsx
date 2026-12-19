import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PersonalDetails from '../components/profile/PersonalDetails.jsx'
import ProfileAccount from '../components/profile/ProfileAccount.jsx'
import ProfileFooter from '../components/profile/ProfileFooter.jsx'
import ProfileHero from '../components/profile/ProfileHero.jsx'
import ProfilePayments from '../components/profile/ProfilePayments.jsx'
import ProfilePaymentForm from '../components/profile/ProfilePaymentForm.jsx'
import { getPaymentMethods } from '../components/profile/profilePaymentMethods.js'
import ProfilePreferences from '../components/profile/ProfilePreferences.jsx'
import ProfileSections from '../components/profile/ProfileSections.jsx'
import ProfileSecurity from '../components/profile/ProfileSecurity.jsx'
import ProfileTastes from '../components/profile/ProfileTastes.jsx'
import { defaultPreferences } from '../data/profile.js'
import { formatBookingForDashboard } from '../data/bookingCatalog.js'
import { useAppData } from '../context/AppDataContext.jsx'
import './ProfilePage.css'

export default function ProfilePage() {
  const navigate = useNavigate()
  const {
    activeUser,
    profile: activeProfile,
    preferences: activePreferences,
    bookings: userBookings,
    events,
    savedEvents,
    updateProfile,
    updatePreferences,
    showToast,
    deleteAccount,
  } = useAppData()
  const profile = {
    id: activeUser?.id,
    fullName: activeUser?.name || '',
    email: activeUser?.email || '',
    phone: '',
    birthDate: '',
    identity: '',
    language: 'en',
    ...activeProfile,
  }
  const preferences = activePreferences || {
    ...defaultPreferences,
    defaultPayment: '',
    paymentMethodsInitialized: true,
  }
  const accountBookings = userBookings
  const [dialog, setDialog] = useState(null)
  const dialogRef = useRef(null)
  const paymentMethods = getPaymentMethods(preferences)
  const defaultPayment =
    paymentMethods.find(({ id }) => id === preferences.defaultPayment)?.id ??
    paymentMethods[0]?.id ??
    ''

  useEffect(() => {
    if (dialog && !dialogRef.current.open) dialogRef.current.showModal()
  }, [dialog])

  function savePersonalDetails(details) {
    try {
      updateProfile(details)
    } catch (error) {
      showToast('Could not save personal details.', 'error')
      throw error
    }
    showToast('Personal details updated.', 'success')
  }

  function changePreference(name, value) {
    try {
      updatePreferences({ [name]: value })
    } catch {
      showToast('Could not save preferences.', 'error')
      setDialog({
        title: 'Preferences could not be saved',
        message: 'Check that browser storage is available and try again.',
      })
      return false
    }
    showToast('Preferences updated.', 'success')
    return true
  }

  function savePaymentMethods(methods, preferredDefault) {
    const nextDefault =
      methods.find(({ id }) => id === preferredDefault)?.id ?? methods[0]?.id ?? ''
    updatePreferences({
      paymentMethods: methods,
      paymentMethodsInitialized: true,
      defaultPayment: nextDefault,
    })
  }

  function savePaymentMethod(details) {
    const existing = dialog.paymentMethod
    try {
      const methods = existing
        ? paymentMethods.map((method) =>
            method.id === existing.id ? { ...details, id: method.id } : method,
          )
        : [...paymentMethods, { ...details, id: crypto.randomUUID() }]
      savePaymentMethods(methods, defaultPayment)
    } catch (error) {
      showToast('Could not save payment method.', 'error')
      throw error
    }
    dialogRef.current.close()
    showToast(existing ? 'Payment method updated.' : 'Payment method added.', 'success')
  }

  function removePaymentMethod() {
    const methods = paymentMethods.filter(({ id }) => id !== dialog.removeMethod.id)
    try {
      savePaymentMethods(methods, defaultPayment)
    } catch {
      showToast('Could not remove payment method.', 'error')
      setDialog({
        ...dialog,
        error:
          'This method could not be removed. Check that browser storage is available and try again.',
      })
      return
    }
    dialogRef.current.close()
    showToast('Payment method removed.', 'success')
  }

  function showMockAction(title) {
    setDialog({ title, message: 'This action is simulated in the Profile demo.' })
  }

  function exportBookings() {
    const file = new Blob([JSON.stringify(accountBookings, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'entrada-ticket-archive.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function permanentlyDeleteAccount() {
    try {
      await deleteAccount()
      navigate('/login', { replace: true })
    } catch {
      setDialog({
        title: 'Account could not be deleted',
        message: 'Check that browser storage is available and try again.',
      })
    }
  }

  return (
    <div className="entrada-profile min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        precedence="profile"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        precedence="profile"
      />

      <main id="main-content" className="w-full flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <ProfileHero
            key={profile.id}
            profile={profile}
            stats={{
              attended: accountBookings.length,
              saved: savedEvents.length,
              tickets: accountBookings.reduce(
                (sum, booking) =>
                  sum +
                  (booking.items?.reduce(
                    (count, item) => count + item.quantity,
                    0,
                  ) || 0),
                0,
              ),
            }}
          />
          <ProfileSections
            onHistory={() =>
              setDialog({ title: 'Order History & Invoices', history: true })
            }
          />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-8 lg:col-span-8">
              <PersonalDetails
                key={`${profile.id}:${Boolean(activeProfile)}`}
                profile={profile}
                onSave={savePersonalDetails}
              />
              <ProfileSecurity
                email={profile.email}
                twoFactor={preferences.twoFactor}
                onTwoFactorChange={(value) => changePreference('twoFactor', value)}
              />
              <ProfilePayments
                defaultPayment={defaultPayment}
                onDefaultChange={(value) =>
                  changePreference('defaultPayment', value)
                }
                methods={paymentMethods}
                onEdit={(paymentMethod) =>
                  setDialog({ title: 'Edit Payment Method', paymentMethod })
                }
                onRemove={(removeMethod) =>
                  setDialog({ title: 'Remove Payment Method', removeMethod })
                }
                onAdd={() =>
                  setDialog({ title: 'Add Payment Method', addPayment: true })
                }
              />
            </div>

            <aside className="flex flex-col gap-8 lg:col-span-4">
              <ProfileTastes
                district={preferences.district}
                onChangeDistrict={() =>
                  setDialog({ title: 'Primary Search District', editDistrict: true })
                }
                onMock={showMockAction}
              />
              <ProfilePreferences
                preferences={preferences}
                onChange={changePreference}
              />
              <ProfileAccount
                onExport={exportBookings}
                onDeleteAccount={() =>
                  setDialog({ deleteAccount: true, title: 'Delete ENTRADA account' })
                }
              />
            </aside>
          </div>
        </div>
      </main>
      <ProfileFooter onMock={showMockAction} />

      <dialog
        ref={dialogRef}
        aria-label={dialog?.title}
        onClose={() => setDialog(null)}
        className="m-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-lg backdrop:bg-black/50"
      >
        {dialog && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">{dialog.title}</h2>
            {dialog.message && (
              <p className="text-sm text-slate-600">{dialog.message}</p>
            )}
            {dialog.history &&
              (accountBookings.length === 0 ? (
                <p className="text-sm text-slate-600">No bookings yet.</p>
              ) : (
                <ul className="space-y-3">
                  {accountBookings.map((booking) => {
                    const formattedBooking = formatBookingForDashboard(booking, events)
                    return (
                      <li
                        key={booking.id}
                        className="rounded-xl bg-slate-100 p-3 text-sm"
                      >
                        <p className="font-semibold">{formattedBooking.title}</p>
                        <p>
                          {booking.id} · {formattedBooking.date} · {booking.total}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              ))}
            {dialog.editDistrict && (
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  const district = new FormData(event.currentTarget)
                    .get('district')
                    .trim()
                  if (!district) return
                  if (changePreference('district', district)) dialogRef.current.close()
                }}
                className="space-y-3"
              >
                <label className="block text-sm font-semibold">
                  District
                  <input
                    name="district"
                    defaultValue={preferences.district}
                    required
                    className="mt-1 block w-full rounded-xl bg-slate-100 p-3"
                  />
                </label>
                <button className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold">
                  Save
                </button>
              </form>
            )}
            {dialog.removeMethod ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Remove{' '}
                  <strong className="text-slate-900">
                    {dialog.removeMethod.displayName}
                  </strong>{' '}
                  from your saved payment methods?
                </p>
                {dialog.error && (
                  <p role="alert" className="text-sm text-red-700">
                    {dialog.error}
                  </p>
                )}
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    autoFocus
                    onClick={() => dialogRef.current.close()}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={removePaymentMethod}
                    className="rounded-full bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : dialog.deleteAccount ? (
              <div className="space-y-4">
                <p className="text-sm leading-6 text-slate-600">
                  This will permanently delete the signed-in demo account{' '}
                  <strong className="text-slate-900">{activeUser?.email}</strong> and
                  remove its profile, preferences, saved payment methods, saved
                  events, itinerary data, and uploaded avatar and cover.
                </p>
                <p className="text-sm leading-6 text-amber-800">
                  Ticket records are preserved by this demo, but ticket access after
                  account deletion is not supported.
                </p>
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    autoFocus
                    onClick={() => dialogRef.current.close()}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={permanentlyDeleteAccount}
                    className="rounded-full bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800"
                  >
                    Delete account
                  </button>
                </div>
              </div>
            ) : dialog.addPayment || dialog.paymentMethod ? (
              <ProfilePaymentForm
                key={dialog.paymentMethod?.id ?? 'add'}
                method={dialog.paymentMethod}
                onSave={savePaymentMethod}
                onCancel={() => dialogRef.current.close()}
              />
            ) : (
              <form method="dialog">
                <button
                  autoFocus
                  className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold"
                >
                  Close
                </button>
              </form>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
