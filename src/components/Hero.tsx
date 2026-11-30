import hero from '../assets/mekaniker.webp'
import { contact } from '../data/site'
import { PlateInput } from './PlateInput'

interface Props {
  plate: string
  onPlate: (v: string) => void
  onStart: () => void
}

export function Hero({ plate, onPlate, onStart }: Props) {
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

          <form
            className="quick"
            onSubmit={(e) => {
              e.preventDefault()
              onStart()
            }}
          >
            <label className="quick__label" htmlFor="quick-plate">
              Start bestillingen med registreringsnummeret
            </label>
            <div className="quick__row">
              <PlateInput id="quick-plate" value={plate} onChange={onPlate} />
              <button type="submit" className="btn btn--light quick__btn">
                Bestill time
              </button>
            </div>
            <span className="quick__alt">
              Eller ring <a href={contact.phoneHref}>{contact.phone}</a>
            </span>
          </form>
        </div>
      </div>
    </section>
  )
}
