import skilt from '../assets/godkjent-skilt.webp'

const approvals = [
  {
    title: 'BilXtra godkjent el-bil-verksted',
    text: 'Opplæring og utstyr for å jobbe trygt med batteri og høyspenning på elbil og hybrid.',
  },
  {
    title: 'Godkjent av Statens vegvesen',
    text: 'Godkjent bilverksted og kontrollorgan for EU-kontroll.',
  },
]

export function Approvals() {
  return (
    <section id="godkjent" className="approvals">
      <div className="container approvals__inner">
        <figure className="approvals__figure" data-reveal>
          <img src={skilt} alt="Skiltene BilXtra godkjent el-bil verksted og Godkjent av Statens vegvesen på veggen" width={560} height={670} loading="lazy" />
          <figcaption>Skiltene ved inngangen i Skibåsen 20J.</figcaption>
        </figure>
        <div className="approvals__body" data-reveal>
          <h2 className="approvals__title">Godkjent for elbil.</h2>
          <ul className="approvals__list">
            {approvals.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <span>{a.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
