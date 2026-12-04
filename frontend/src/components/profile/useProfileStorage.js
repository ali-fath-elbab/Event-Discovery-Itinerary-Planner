import { useState } from 'react'

export default function useProfileStorage(key, defaults) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(key))
      const initialValue = { ...defaults }

      // Keep defaults for missing fields or values with the wrong type.
      for (const field of Object.keys(defaults)) {
        if (typeof stored?.[field] === typeof defaults[field]) {
          initialValue[field] = stored[field]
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
