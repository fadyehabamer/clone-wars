import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Ticks once a second until the target time. Returns null once it has passed. */
export function useCountdown(targetIso: string): Countdown | null {
  const target = Date.parse(targetIso)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const left = target - now
  if (!Number.isFinite(left) || left <= 0) return null

  const totalSeconds = Math.floor(left / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}
