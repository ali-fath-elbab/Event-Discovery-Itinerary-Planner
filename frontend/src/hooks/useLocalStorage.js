import { useEffect, useState } from 'react'

/**
 * Manages React state and persists it in localStorage.
 * Restores the saved value after a page refresh.
 *
 * @template T
 * @param {string} key - The localStorage key.
 * @param {T} initialValue - The default value if no stored value exists.
 * @returns {[T, import('react').Dispatch<import('react').SetStateAction<T>>]}
 * The stored state and its setter function.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      return
    }
  }, [key, value])

  return [value, setValue]
}