import { useState } from 'react'
import { validateProfile } from './validateProfile.js'

export default function PersonalDetails({ profile, onSave }) {
  const [draft, setDraft] = useState({ ...profile, birthDate: displayDate(profile.birthDate) })
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState('')

  function changeField(name, value) {
    setDraft({ ...draft, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setFeedback('')
  }

  function field(name) {
    return {
      value: draft[name],
      onChange: (event) => changeField(name, event.target.value),
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      'data-profile-field': name,
    }
  }

  function changeLanguage(event) {
    changeField('language', event.target.value)
  }

  function saveDetails(event) {
    event.preventDefault()
    const details = {
      fullName: draft.fullName.trim(),
      birthDate: storageDate(draft.birthDate.trim()),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      identity: draft.identity.trim(),
      language: draft.language,
    }
    const issues = validateProfile(details)
    setErrors(issues)
    const firstError = Object.keys(issues)[0]
    if (firstError) {
      event.currentTarget.querySelector('[data-profile-field="' + firstError + '"]')?.focus()
      setFeedback('Check the highlighted fields and try again.')
      return
    }
    try {
      onSave(details)
      setDraft({ ...details, birthDate: displayDate(details.birthDate) })
      setFeedback('Personal details saved.')
    } catch {
      setFeedback('Your details could not be saved. Check that browser storage is available and try again.')
    }
  }

  return (
    <section id="personal-info"
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        <div className="flex items-center justify-between">
            <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Account Profile
                </span>
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">
                    <span>Personal Details</span>
                    <span className="material-symbols-outlined text-[20px] text-green-600" aria-hidden="true">check_circle</span>
                </h2>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                Egypt +20
            </span>
        </div>

        <p className="text-sm leading-6 text-slate-500">
            Your legal details are securely matched against your Egyptian National ID or Passport to
            enable
            friction-free box office collection and VIP venue turnstile entry.
        </p>

        <form className="space-y-5" onSubmit={saveDetails} noValidate>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                    <label htmlFor="profile-full-name"
                        className="mb-2 block text-sm font-semibold text-slate-900">
                        Full Name (as per ID / Passport)
                    </label>

                    <div className="relative">
                        <input type="text" id="profile-full-name" name="profile-full-name"
                            {...field("fullName")}
                            className="w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-amber-400" />
                        <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-3.5 text-[18px] text-slate-400" aria-hidden="true">person</span>
                    </div>
                    <FieldError name="fullName" errors={errors} />
                </div>

                <div>
                    <label htmlFor="profile-date-of-birth"
                        className="mb-2 block text-sm font-semibold text-slate-900">
                        Date of Birth
                    </label>

                    <div className="relative">
                        <input type="text" id="profile-date-of-birth" name="profile-date-of-birth"
                            {...field("birthDate")}
                            className="w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-amber-400" />
                        <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-3.5 text-[18px] text-slate-400" aria-hidden="true">calendar_today</span>
                    </div>
                    <FieldError name="birthDate" errors={errors} />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label htmlFor="profile-phone" className="text-sm font-semibold text-slate-900">
                            Egyptian Mobile Number
                        </label>

                        <span
                            className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check</span>
                            Verified
                        </span>
                    </div>

                    <div
                        className="flex items-center overflow-hidden rounded-xl bg-slate-100 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-400">
                        <span
                            className="flex items-center gap-1 bg-slate-200 px-3.5 py-3 text-sm font-bold text-slate-900">
                            🇪🇬 +20
                        </span>
                        <input type="tel" id="profile-phone" name="profile-phone" {...field("phone")}
                            className="w-full bg-transparent px-4 py-3 text-sm text-slate-900 outline-none" />
                        <span className="material-symbols-outlined pr-3.5 text-[20px] text-green-600" aria-hidden="true">verified</span>
                    </div>
                    <FieldError name="phone" errors={errors} />
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label htmlFor="profile-email" className="text-sm font-semibold text-slate-900">
                            Email Address
                        </label>

                        <span
                            className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check</span>
                            Verified
                        </span>
                    </div>

                    <div className="relative">
                        <input type="email" id="profile-email" name="profile-email"
                            {...field("email")}
                            className="w-full rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-amber-400" />
                        <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-3.5 text-[20px] text-green-600" aria-hidden="true">verified</span>
                    </div>
                    <FieldError name="email" errors={errors} />
                </div>

            </div>

            <div className="pt-1">
                <label htmlFor="profile-national-id"
                    className="mb-2 block text-sm font-semibold text-slate-900">
                    Egyptian National ID Number (14 Digits) / Passport ID
                </label>

                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <input type="text" id="profile-national-id" name="profile-national-id"
                            {...field("identity")}
                            className="w-full rounded-xl bg-slate-100 px-4 py-3 font-mono text-sm tracking-wider text-slate-900 outline-none transition-all focus:bg-white focus:ring-2 focus:ring-amber-400" />
                        <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-3.5 text-[18px] text-green-600" aria-hidden="true">lock</span>
                    </div>
                    <FieldError name="identity" errors={errors} />

                    <div
                        className="flex shrink-0 items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs font-semibold text-slate-600">
                        <span className="material-symbols-outlined text-[18px] text-green-600" aria-hidden="true">shield</span>
                        <span>Government-Secured Vault</span>
                    </div>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                    Required by Ministry of Interior and venue gate scanners for high-tier concert
                    passes.
                </p>
            </div>

            <fieldset className="pt-2">
                <legend className="mb-2 text-sm font-semibold text-slate-900">
                    Preferred Communication Language
                </legend>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    <label
                        className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-100 p-3.5 transition-colors hover:bg-slate-200">
                        <div className="flex items-center gap-3">
                            <input type="radio" name="language" value="en" checked={draft.language === "en"} onChange={changeLanguage}
                                className="h-4 w-4 accent-amber-500" />
                            <div>
                                <span className="block text-sm font-semibold text-slate-900">English</span>
                                <span className="block text-xs text-slate-500">Interface &amp;
                                    Receipts</span>
                            </div>
                        </div>
                        <span className="text-xs font-bold text-slate-400">EN</span>
                    </label>

                    <label
                        className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-100 p-3.5 transition-colors hover:bg-slate-200">
                        <div className="flex items-center gap-3">
                            <input type="radio" name="language" value="ar" checked={draft.language === "ar"} onChange={changeLanguage}
                                className="h-4 w-4 accent-amber-500" />
                            <div>
                                <span className="block text-sm font-semibold text-slate-900">العربية</span>
                                <span className="block text-xs text-slate-500">الواجهة والتذاكر</span>
                            </div>
                        </div>
                        <span className="text-xs font-bold text-slate-400">AR</span>
                    </label>



                </div>
            </fieldset>

            <div className="flex flex-col items-center justify-between gap-4 pt-4 sm:flex-row">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="material-symbols-outlined text-[16px] text-green-600" aria-hidden="true">check_circle</span>
                    Last modified 3 days ago from Cairo, EG
                </span>

                <button type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-amber-300 sm:w-auto">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">save</span>
                    <span>Save Personal Details</span>
                </button>
            </div>

            <p role="status" className="text-sm text-slate-600" hidden={!feedback}>{feedback}</p>
        </form>

    </section>
  )
}

function FieldError({ name, errors }) {
  if (!errors[name]) return null
  return <p id={name + '-error'} className="mt-1 text-sm text-red-700">{errors[name]}</p>
}

function displayDate(value) {
  const date = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  return date ? [date[3], date[2], date[1]].join(' / ') : value
}

function storageDate(value) {
  const date = /^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/.exec(value)
  return date ? [date[3], date[2].padStart(2, '0'), date[1].padStart(2, '0')].join('-') : value
}
