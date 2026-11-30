const HEADER_OFFSET = 70

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: 'smooth' })
}

/** onClick handler for in-page anchors: smooth-scroll with sticky-header offset. */
export const anchorTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault()
  scrollToSection(id)
  history.replaceState(null, '', `#${id}`)
}
