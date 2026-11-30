import personbil from '../assets/personbil.webp'
import elbil from '../assets/elbil.webp'
import suv from '../assets/suv.webp'

const cars = [
  { src: personbil, alt: 'Personbil', title: 'Personbil og stasjonsvogn', text: 'Service etter fabrikkens program.' },
  { src: elbil, alt: 'Elbil', title: 'Elbil og hybrid', text: 'Service og reparasjon, også på høyspenningsanlegg.' },
  { src: suv, alt: 'SUV', title: 'SUV, firehjulstrekk og varebil', text: 'Garantien beholdes når vi gjør jobben.' },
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
