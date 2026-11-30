import logo from '../assets/logo-kjellemo-gra.png'
import { anchorTo } from '../scroll'

const links = [
  { id: 'tjenester', label: 'Tjenester' },
  { id: 'om', label: 'Om oss' },
  { id: 'kontakt', label: 'Kontakt' },
]

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a
          href="#"
          className="header__logo"
          aria-label="Kjellemo autorisert bilverksted"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src={logo} alt="Kjellemo autorisert bilverksted" width={142} height={62} />
        </a>
        <nav className="header__nav" aria-label="Hovedmeny">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={anchorTo(l.id)} className="header__link">
              {l.label}
            </a>
          ))}
          <a href="#bestill" onClick={anchorTo('bestill')} className="btn btn--dark header__cta">
            Bestill time
          </a>
        </nav>
      </div>
    </header>
  )
}
