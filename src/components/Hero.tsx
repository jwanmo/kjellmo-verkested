import heroJpg from '../assets/mekaniker.jpg'
import heroWebp from '../assets/mekaniker.webp'
import { contact } from '../data/site'
import { anchorTo } from '../scroll'

export function Hero({ showImage = true }: { showImage?: boolean }) {
  return (
    <section className="hero">
      {showImage && (
        <picture className="hero__media">
          <source srcSet={heroWebp} type="image/webp" />
          <img src={heroJpg} alt="" fetchPriority="high" />
        </picture>
      )}
      <div className="hero__shade hero__shade--side" aria-hidden />
      <div className="hero__shade hero__shade--bottom" aria-hidden />

      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Vi fikser bilen.
            <br />
            Du får lånebil.
          </h1>
          <p className="hero__lead">
            Service, reparasjon og EU-kontroll på de fleste bilmerker. Fabrikkgarantien gjelder fortsatt, og du kjører
            gratis lånebil mens vi jobber.
          </p>
          <div className="hero__actions">
            <a href="#bestill" onClick={anchorTo('bestill')} className="btn btn--light btn--lg">
              Bestill time
            </a>
            <a href={contact.phoneHref} className="btn btn--outline-light btn--lg">
              Ring {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
