import { useEffect, useState } from 'react'

/**
 * Delays updating a value until the caller stops changing it for `delay` ms.
 * Useful for live search inputs so filtering and URL sync do not run on every keystroke.
 */
export function useDebounce(value, delay = 250) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => window.clearTimeout(timerId)
  }, [value, delay])

  return debouncedValue
}
