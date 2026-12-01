import { useEffect, useState } from 'react'
import logo from '../assets/logo-kjellemo-gra.webp'
import { contact } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useOpeningStatus } from '../hooks/useOpeningStatus'
import { scrollToSection } from '../scroll'

const links = [
  { id: 'tjenester', label: 'Tjenester' },
  { id: 'godkjent', label: 'Godkjent' },
  { id: 'merker', label: 'Alle biler' },
  { id: 'om', label: 'Om oss' },
  { id: 'kontakt', label: 'Kontakt' },
]

export function Header() {
  const status = useOpeningStatus()
  const active = useActiveSection([...links.map((l) => l.id), 'bestill'])
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToSection(id)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="container nav__bar">
        <a
          href="#"
          className="nav__logo"
          aria-label="Kjellemo autorisert bilverksted, til toppen"
          onClick={(e) => {
            e.preventDefault()
            setMenuOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src={logo} alt="Kjellemo autorisert bilverksted" width={110} height={48} />
        </a>

        <nav className="nav__links" aria-label="Hovedmeny">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={go(l.id)}
              className={`nav__link${active === l.id ? ' is-active' : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <a href={contact.phoneHref} className="nav__phone">
            <span className="nav__status">
              <span className={`nav__dot ${status.open ? 'is-open' : 'is-closed'}`} aria-hidden />
              {status.open ? 'Åpent nå' : 'Stengt nå'}
            </span>
            <span className="nav__number">{contact.phone}</span>
          </a>
          <a href="#bestill" onClick={go('bestill')} className="btn btn--dark nav__cta">
            Bestill time
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobilmeny"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? 'Lukk' : 'Meny'}
          </button>
        </div>
      </div>

      <div id="mobilmeny" className="nav__sheet" hidden={!menuOpen}>
        <div className="container">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="nav__sheet-link">
              {l.label}
            </a>
          ))}
          <div className="nav__sheet-foot">
            <span>{status.text}</span>
            <a href={contact.phoneHref} className="nav__sheet-phone">
              Ring {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
