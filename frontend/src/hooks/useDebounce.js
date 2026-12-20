import { useEffect, useState } from 'react'

/**
 * Delays updating a value until it stops changing.
 * Useful for live search, filtering, and URL synchronization.
 *
 * @template T
 * @param {T} value - The value to debounce.
 * @param {number} [delay=250] - Delay in milliseconds.
 * @returns {T} The debounced value.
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