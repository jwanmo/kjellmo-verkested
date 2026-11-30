import fasade from '../assets/verksted-fasade.jpg'

export function About() {
  return (
    <section id="om" className="about">
      <div className="container about__inner">
        <div data-reveal>
          <h2 className="about__title">Lokalt verksted. Kjede i ryggen.</h2>
          <p className="about__text">
            Uavhengig verksted i BilXtra-kjeden. Godkjent av Statens vegvesen for EU-kontroll.
          </p>
        </div>
        <figure className="about__figure" data-reveal>
          <img src={fasade} alt="Verkstedet i Skibåsen 20J" loading="lazy" width={632} height={395} />
          <figcaption>Skibåsen 20J, Sørlandsparken</figcaption>
        </figure>
      </div>
    </section>
  )
}
