import { useEffect, useState } from 'react'

/** Id of the section currently under the sticky header, or '' near the top. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState('')
  const key = ids.join(',')
  useEffect(() => {
    const onScroll = () => {
      const line = 120
      let cur = ''
      for (const id of key.split(',')) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [key])
  return active
}
