import { useState } from 'react'

export default function useLocalStorage(key, defaults) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(key))
      return Object.fromEntries(Object.entries(defaults).map(([field, fallback]) => [
        field,
        typeof stored?.[field] === typeof fallback ? stored[field] : fallback,
      ]))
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
