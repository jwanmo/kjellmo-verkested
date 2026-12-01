import elbilSkilt from '../assets/godkjent-elbil.webp'
import vegvesenSkilt from '../assets/godkjent-vegvesen.webp'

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
          <div className="approvals__signs">
            <img src={elbilSkilt} alt="Skilt: BilXtra godkjent el-bil verksted" width={500} height={480} loading="lazy" />
            <img src={vegvesenSkilt} alt="Skilt: Godkjent av Statens vegvesen, Bilverksted 01" width={700} height={400} loading="lazy" />
          </div>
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
