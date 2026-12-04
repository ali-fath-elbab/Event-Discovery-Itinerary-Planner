import { useState } from 'react'

export default function useProfileStorage(key, defaults) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(key))
      const initialValue = { ...defaults }

      // Keep defaults for missing fields or values with the wrong type.
      for (const field of Object.keys(defaults)) {
        const value = stored?.[field]
        const fallback = defaults[field]
        const matches = Array.isArray(fallback) ? Array.isArray(value) : typeof value === typeof fallback
        if (matches) {
          initialValue[field] = value
        }
      }

      return initialValue
    } catch {
      return defaults
    }
  })

  function save(nextValue) {
    window.localStorage.setItem(key, JSON.stringify(nextValue))
    setValue(nextValue)
  }

  return [value, save]
}
