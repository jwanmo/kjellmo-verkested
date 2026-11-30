import fasade from '../assets/verksted-fasade.jpg'

export function About() {
  return (
    <section id="om" className="about">
      <div className="container about__inner">
        <div>
          <h2 className="about__title">Lokalt verksted. Kjede i ryggen.</h2>
          <p className="about__text">
            Vi er et uavhengig verksted i Sørlandsparken og en del av BilXtra-kjeden. Det betyr korte beslutningsveier
            og folk du kan snakke med, med tilgang til deler, verktøy og opplæring fra en stor kjede.
          </p>
          <p className="about__text about__text--follow">
            Vi er godkjent av Statens vegvesen for EU-kontroll, og har gode omtaler på Mittanbud.
          </p>
        </div>
        <figure className="about__figure">
          <img src={fasade} alt="Verkstedet i Skibåsen 20J" loading="lazy" width={632} height={395} />
          <figcaption>Verkstedet i Skibåsen 20J. Inngang til kundemottak ved siden av BilXtra-skiltet.</figcaption>
        </figure>
      </div>
    </section>
  )
}
