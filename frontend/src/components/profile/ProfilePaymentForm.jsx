import { useState } from 'react'
import { providersByType, validatePaymentMethod } from './profilePaymentMethods.js'

const fieldClass =
  'mt-1 block w-full rounded-xl bg-slate-100 p-3 text-sm outline-none focus:ring-2 focus:ring-amber-400'

export default function ProfilePaymentForm({ method, onSave, onCancel }) {
  const [draft, setDraft] = useState(() =>
    method
      ? {
          type: method.type,
          provider: method.provider,
          displayName: method.displayName,
          lastFour: method.lastFour,
        }
      : { type: 'card', provider: '', displayName: '', lastFour: '' },
  )
  const [errors, setErrors] = useState({})
  const [storageError, setStorageError] = useState('')

  function field(name) {
    return {
      id: 'payment-' + name,
      name,
      value: draft[name],
      onChange(event) {
        const value = event.target.value
        setDraft(
          name === 'type'
            ? { ...draft, type: value, provider: '', lastFour: '' }
            : { ...draft, [name]: value },
        )
        setErrors({})
        setStorageError('')
      },
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? 'payment-' + name + '-error' : undefined,
    }
  }

  function submit(event) {
    event.preventDefault()
    const details = {
      ...draft,
      displayName: draft.displayName.trim(),
      lastFour: draft.lastFour.trim(),
    }
    const issues = validatePaymentMethod(details)
    setErrors(issues)
    const firstError = Object.keys(issues)[0]
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus()
      return
    }

    try {
      onSave(details)
    } catch {
      setStorageError(
        'This method could not be saved. Check that browser storage is available and try again.',
      )
    }
  }

  const isWallet = draft.type === 'wallet'

  return (
    <form className="space-y-3" noValidate onSubmit={submit}>
      <div>
        <label htmlFor="payment-type" className="text-sm font-semibold">
          Payment method
        </label>
        <select
          {...field('type')}
          className={fieldClass}
          autoFocus
          disabled={Boolean(method)}
        >
          <option value="card">Card</option>
          <option value="wallet">Wallet</option>
        </select>
        <FieldError name="type" errors={errors} />
      </div>
      <div>
        <label htmlFor="payment-provider" className="text-sm font-semibold">
          {isWallet ? 'Wallet provider' : 'Card network'}
        </label>
        <select {...field('provider')} className={fieldClass}>
          <option value="">Choose a provider</option>
          {providersByType[draft.type].map((provider) => (
            <option key={provider} value={provider}>
              {provider}
            </option>
          ))}
        </select>
        <FieldError name="provider" errors={errors} />
      </div>
      <div>
        <label htmlFor="payment-displayName" className="text-sm font-semibold">
          Display name
        </label>
        <input
          {...field('displayName')}
          className={fieldClass}
          maxLength={40}
          autoComplete="off"
          placeholder={isWallet ? 'e.g. My wallet' : 'e.g. Travel card'}
        />
        <FieldError name="displayName" errors={errors} />
      </div>
      <div>
        <label htmlFor="payment-lastFour" className="text-sm font-semibold">
          {isWallet
            ? 'Wallet identifier (last four digits)'
            : 'Card last four digits'}
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-3 flex items-center text-sm text-slate-500"
          >
            ••••
          </span>
          <input
            {...field('lastFour')}
            className={fieldClass + ' pl-12 font-mono'}
            inputMode="numeric"
            pattern="[0-9]{4}"
            onBeforeInput={(event) => {
              if (event.data && !/^\d+$/.test(event.data)) event.preventDefault()
            }}
            onPaste={(event) => {
              const text = event.clipboardData.getData('text').trim()
              if (!/^\d{4}$/.test(text)) {
                event.preventDefault()
                setErrors({ lastFour: 'Paste only the last four digits.' })
              }
            }}
            onChange={(event) => {
              const value = event.target.value
              if (!/^\d{0,4}$/.test(value)) {
                setErrors({ lastFour: 'Enter only the last four digits.' })
                return
              }
              setDraft({ ...draft, lastFour: value })
              setErrors({})
              setStorageError('')
            }}
            autoComplete="off"
            placeholder="1234"
          />
        </div>
        <FieldError name="lastFour" errors={errors} />
      </div>
      {storageError && (
        <p role="alert" className="text-sm text-red-700">
          {storageError}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-full bg-amber-400 px-5 py-2 text-sm font-bold hover:bg-amber-500"
        >
          Save
        </button>
      </div>
    </form>
  )
}

function FieldError({ name, errors }) {
  return errors[name] ? (
    <p className="mt-1 text-sm text-red-700" id={'payment-' + name + '-error'}>
      {errors[name]}
    </p>
  ) : null
}
