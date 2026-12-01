import skilt from '../assets/godkjent-skilt.webp'
import fasade from '../assets/verksted-fasade.jpg'

const approvals = [
  {
    title: 'Godkjent el-bil-verksted',
    text: 'BilXtra-godkjent, med opplæring og utstyr for batteri og høyspenning.',
  },
  {
    title: 'Godkjent av Statens vegvesen',
    text: 'Godkjent bilverksted og kontrollorgan for EU-kontroll.',
  },
]

export function About() {
  return (
    <section id="om" className="about">
      <div className="container about__inner">
        <div data-reveal>
          <h2 className="about__title">Lokalt verksted. Kjede i ryggen.</h2>
          <p className="about__text">Uavhengig verksted i BilXtra-kjeden, i Sørlandsparken.</p>
          <ul className="about__approvals">
            {approvals.map((a) => (
              <li key={a.title}>
                <span className="about__check" aria-hidden />
                <span>
                  <strong>{a.title}</strong>
                  <span>{a.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="about__collage" data-reveal>
          <img
            className="about__photo"
            src={fasade}
            alt="Verkstedet i Skibåsen 20J"
            loading="lazy"
            width={632}
            height={395}
          />
          <img
            className="about__sign"
            src={skilt}
            alt="Skiltene BilXtra godkjent el-bil verksted og Godkjent av Statens vegvesen ved inngangen"
            loading="lazy"
            width={560}
            height={670}
          />
          <figcaption>Skibåsen 20J, Sørlandsparken. Godkjenningene henger ved inngangen.</figcaption>
        </figure>
      </div>
    </section>
  )
}
