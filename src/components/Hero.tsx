import hero from '../assets/mekaniker.webp'
import { contact } from '../data/site'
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
          <p className="hero__kicker">Godkjent el-bil-verksted · Sørlandsparken</p>
          <h1 className="hero__title">
            Riktig service.
            <br />
            Trygg på veien.
          </h1>
          <p className="hero__lead">Service og reparasjon på alle bilmerker. Gratis lånebil mens vi jobber.</p>
          <div className="hero__actions">
            <a href="#tjenester" onClick={anchorTo('tjenester')} className="btn btn--light hero__btn">
              Se tjenestene
            </a>
            <a href={contact.phoneHref} className="hero__link">
              Ring {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
