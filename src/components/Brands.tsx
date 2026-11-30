import bmw from '../assets/bmw.webp'
import elbil from '../assets/elbil.webp'
import mercedes from '../assets/mercedes.webp'

const cars = [
  { src: bmw, alt: 'BMW', title: 'BMW', text: 'Service etter fabrikkens program.' },
  { src: elbil, alt: 'Elbil', title: 'Elbil og hybrid', text: 'Service og reparasjon, også på høyspenningsanlegg.' },
  { src: mercedes, alt: 'Mercedes', title: 'Mercedes og andre merker', text: 'Garantien beholdes når vi gjør jobben.' },
]

export function Brands() {
  return (
    <section id="merker" className="brands">
      <div className="container">
        <div className="brands__head">
          <h2>Ett verksted for alle merker.</h2>
          <p>
            Du trenger ikke merkeverkstedet for å beholde nybilgarantien. Vi følger produsentens program og fører alt i
            den digitale serviceboken.
          </p>
        </div>
        <div className="brands__grid">
          {cars.map((c) => (
            <figure key={c.title} className="brands__card">
              <div className="brands__img">
                <img src={c.src} alt={c.alt} loading="lazy" />
              </div>
              <figcaption>
                <strong>{c.title}</strong>
                <span>{c.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
