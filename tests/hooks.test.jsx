import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'

import { useLocalStorage } from '../frontend/src/hooks/useLocalStorage.js'
import { useDebounce } from '../frontend/src/hooks/useDebounce.js'

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('reads an existing value from localStorage', () => {
    window.localStorage.setItem(
      'test-preferences',
      JSON.stringify({ theme: 'dark' }),
    )

    const { result } = renderHook(() =>
      useLocalStorage('test-preferences', { theme: 'light' }),
    )

    expect(result.current[0]).toEqual({ theme: 'dark' })
  })

  it('updates the state and saves the new value to localStorage', () => {
    const { result } = renderHook(() =>
      useLocalStorage('test-count', 0),
    )

    act(() => {
      result.current[1](5)
    })

    expect(result.current[0]).toBe(5)
    expect(window.localStorage.getItem('test-count')).toBe('5')
  })

  it('uses the initial value when stored JSON is invalid', () => {
    window.localStorage.setItem('test-invalid', '{invalid json')

    const { result } = renderHook(() =>
      useLocalStorage('test-invalid', 'default'),
    )

    expect(result.current[0]).toBe('default')
  })
})

describe('useDebounce', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('updates the value only after the specified delay', () => {
    vi.useFakeTimers()

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'first' } },
    )

    expect(result.current).toBe('first')

    rerender({ value: 'second' })

    expect(result.current).toBe('first')

    act(() => {
      vi.advanceTimersByTime(299)
    })

    expect(result.current).toBe('first')

    act(() => {
      vi.advanceTimersByTime(1)
    })

    expect(result.current).toBe('second')
  })

  it('resets the delay when the value changes again', () => {
    vi.useFakeTimers()

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'first' } },
    )

    rerender({ value: 'second' })

    act(() => {
      vi.advanceTimersByTime(200)
    })

    rerender({ value: 'third' })

    act(() => {
      vi.advanceTimersByTime(299)
    })

    expect(result.current).toBe('first')

    act(() => {
      vi.advanceTimersByTime(1)
    })

    expect(result.current).toBe('third')
  })
})
