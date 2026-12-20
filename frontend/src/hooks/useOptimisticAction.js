import { useState } from 'react'

export function useOptimisticAction({ apply, rollback, onError }) {
  const [pending, setPending] = useState(false)

  async function run(operation, nextState, currentState) {
    apply(nextState)
    setPending(true)
    try {
      await operation()
      return true
    } catch (error) {
      rollback(currentState)
      onError?.(error)
      return false
    } finally {
      setPending(false)
    }
  }

  return { run, pending }
}
