import { useCallback, useEffect, useState } from 'react'
import { fetchHealth } from '../services/api'
import type { HealthResponse } from '../types'

export type HealthState = { state: 'checking' } | { state: 'online'; data: HealthResponse } | { state: 'offline' }

export function useHealth() {
  const [health, setHealth] = useState<HealthState>({ state: 'checking' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timer = window.setTimeout(() => controller.abort(), 5000)
    setHealth({ state: 'checking' })
    fetchHealth(controller.signal)
      .then((data) => active && setHealth({ state: 'online', data }))
      .catch(() => active && setHealth({ state: 'offline' }))
      .finally(() => window.clearTimeout(timer))
    return () => {
      active = false
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { health, retry }
}
