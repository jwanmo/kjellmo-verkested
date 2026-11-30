import hero from '../assets/mekaniker.webp'
import { anchorTo } from '../scroll'

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__media">
        <img src={hero} alt="" fetchPriority="high" />
      </div>
      <div className="hero__shade hero__shade--side" aria-hidden />
      <div className="hero__shade hero__shade--bottom" aria-hidden />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__kicker">Autorisert bilverksted · Sørlandsparken</p>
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
            <a href="#bestill" onClick={anchorTo('bestill')} className="btn btn--light hero__btn">
              Bestill time
            </a>
            <a href="#tjenester" onClick={anchorTo('tjenester')} className="hero__link">
              Se hva vi gjør
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
