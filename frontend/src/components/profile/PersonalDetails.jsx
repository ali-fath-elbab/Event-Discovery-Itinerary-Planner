import { useState } from 'react'
import { languages, profileFields } from '../../data/profile.js'
import { validateProfile } from '../../utils/validation.js'
import ProfilePanel from './ProfilePanel.jsx'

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

export default function PersonalDetails({ profile, onSave }) {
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
    const details = { ...draft }
    for (const field of profileFields) {
      details[field.name] = draft[field.name].trim()
    }
    const violations = validateProfile(details)
    setErrors(violations)

    const firstInvalidField = Object.keys(violations)[0]
    if (firstInvalidField) {
      setFeedback('Check the highlighted fields and try again.')
      const invalidInput = event.currentTarget.elements.namedItem(firstInvalidField)
      if (invalidInput instanceof HTMLElement) {
        invalidInput.focus()
      }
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
    <ProfilePanel id="personal-info" category="Account Profile" title="Personal Details">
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
    </ProfilePanel>
  )
}
