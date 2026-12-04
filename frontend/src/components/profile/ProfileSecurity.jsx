import { useState } from 'react'
import ProfileToggle from './ProfileToggle.jsx'

export default function ProfileSecurity({ email, twoFactor, onTwoFactorChange }) {
  const [passwords, setPasswords] = useState({ current: '••••••••••••', next: '', confirm: '' })
  const [feedback, setFeedback] = useState('')

  function changePassword(field, value) {
    setPasswords({ ...passwords, [field]: value })
    setFeedback('')
  }

  function updatePassword() {
    if (!passwords.current || passwords.current === '••••••••••••') setFeedback('Enter your current password.')
    else if (passwords.next.length < 8) setFeedback('Enter at least 8 characters for the new password.')
    else if (passwords.next !== passwords.confirm) setFeedback('The new passwords do not match.')
    else {
      setPasswords({ current: '••••••••••••', next: '', confirm: '' })
      setFeedback('Password update simulated. No credentials were stored.')
    }
  }

  return (
    <section id="security"
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Authentication
            </span>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Security &amp; Password
            </h2>
        </div>

        <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">
                Change Password
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div>
                    <label htmlFor="profile-current-password"
                        className="mb-1.5 block text-xs font-semibold text-slate-500">
                        Current Password
                    </label>
                    <input type="password" id="profile-current-password" name="profile-current-password"
                        value={passwords.current} onChange={(event) => changePassword("current", event.target.value)}
                        className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:bg-white focus:ring-2 focus:ring-amber-400" />
                </div>

                <div>
                    <label htmlFor="profile-new-password"
                        className="mb-1.5 block text-xs font-semibold text-slate-500">
                        New Password
                    </label>
                    <input type="password" id="profile-new-password" name="profile-new-password"
                        placeholder="Min. 8 characters" value={passwords.next} onChange={(event) => changePassword("next", event.target.value)}
                        className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-amber-400" />
                </div>

                <div>
                    <label htmlFor="profile-confirm-password"
                        className="mb-1.5 block text-xs font-semibold text-slate-500">
                        Confirm Password
                    </label>
                    <input type="password" id="profile-confirm-password" name="profile-confirm-password"
                        placeholder="Re-enter password" value={passwords.confirm} onChange={(event) => changePassword("confirm", event.target.value)}
                        className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-amber-400" />
                </div>

            </div>

            <div className="flex justify-end pt-1">
                <button type="button" onClick={updatePassword}
                    className="rounded-full bg-slate-100 px-5 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200">
                    Update Password
                </button>
            </div>
        </div>

        <div
            className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-100 p-5 sm:flex-row sm:items-center">

            <div className="flex items-start gap-3.5">
                <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-500 shadow-sm">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">phonelink_lock</span>
                </div>

                <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900">
                            Two-Factor Authentication (2FA)
                        </span>
                        <span
                            className="rounded-md bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                            {twoFactor ? "Active" : "Inactive"}
                        </span>
                    </div>

                    <p className="text-xs leading-5 text-slate-500">
                        Requires 6-digit WhatsApp or SMS verification code before authorizing high-value
                        ticket checkout (&gt; 2,500 EGP).
                    </p>
                </div>
            </div>

            <ProfileToggle label="Two-Factor Authentication (2FA)" checked={twoFactor} onChange={onTwoFactorChange} />

        </div>

        <div className="space-y-3 pt-2">
            <h3 className="text-sm font-semibold text-slate-900">
                Connected Identities
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3.5">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-sm">
                            G
                        </div>
                        <div>
                            <span className="block text-sm font-semibold text-slate-900">Google
                                Account</span>
                            <span
                                className="block text-xs text-slate-500">{email}</span>
                        </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-600"></span>
                        Connected
                    </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-100 p-3.5">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                            <span className="material-symbols-outlined text-[16px] text-slate-900" aria-hidden="true">file_download</span>
                        </div>
                        <div>
                            <span className="block text-sm font-semibold text-slate-900">Apple ID</span>
                            <span className="block text-xs text-slate-500">k•••••@icloud.com</span>
                        </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-600"></span>
                        Connected
                    </span>
                </div>

            </div>
        </div>

        <p role="status" className="text-sm text-slate-600" hidden={!feedback}>{feedback}</p>
    </section>
  )
}
