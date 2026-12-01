import { useEffect, useState } from 'react'

/** Id of the section currently under the sticky header, or '' near the top. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState('')
  const key = ids.join(',')
  useEffect(() => {
    const onScroll = () => {
      const line = 120
      // The passed section whose top is closest above the line, regardless of list order.
      let cur = ''
      let best = -Infinity
      for (const id of key.split(',')) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line && top > best) {
          best = top
          cur = id
        }
      }
      // At the very bottom the last section can never reach the line: pick the lowest one.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        let lowest = -Infinity
        for (const id of key.split(',')) {
          const top = document.getElementById(id)?.getBoundingClientRect().top
          if (top !== undefined && top > lowest) {
            lowest = top
            cur = id
          }
        }
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [key])
  return active
}
