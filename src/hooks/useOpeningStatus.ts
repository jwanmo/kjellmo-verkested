import { useEffect, useState } from 'react'

export interface OpeningStatus {
  text: string
  open: boolean
}

/** Current weekday (0 = Sunday) and decimal hour in Norwegian time, regardless of the visitor's timezone. */
function osloNow(date: Date): { day: number; hour: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Oslo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, hour: Number(get('hour')) + Number(get('minute')) / 60 }
}

export function getOpeningStatus(date = new Date()): OpeningStatus {
  const { day, hour } = osloNow(date)
  const weekday = day >= 1 && day <= 5
  if (weekday && hour >= 8 && hour < 16) return { text: 'Åpent nå · stenger 16:00', open: true }
  if (weekday && hour < 8) return { text: 'Stengt · åpner i dag 08:00', open: false }
  const next = day === 5 || day === 6 ? 'mandag' : 'i morgen'
  return { text: `Stengt · åpner ${next} 08:00`, open: false }
}

export function useOpeningStatus(): OpeningStatus {
  const [status, setStatus] = useState(getOpeningStatus)
  useEffect(() => {
    const id = setInterval(() => setStatus(getOpeningStatus()), 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}
