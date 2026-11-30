import personbil from '../assets/personbil.webp'
import elbil from '../assets/elbil.webp'
import suv from '../assets/suv.webp'

const cars = [
  { src: personbil, alt: 'Personbil', title: 'Personbil og stasjonsvogn' },
  { src: elbil, alt: 'Elbil', title: 'Elbil og hybrid' },
  { src: suv, alt: 'SUV', title: 'SUV, firehjulstrekk og varebil' },
]

export function Brands() {
  return (
    <section id="merker" className="brands">
      <div className="container">
        <div className="brands__head" data-reveal>
          <h2>Alle merker. Garantien beholdes.</h2>
        </div>
        <div className="brands__grid">
          {cars.map((c) => (
            <figure key={c.title} className="brands__card" data-reveal>
              <div className="brands__img">
                <img src={c.src} alt={c.alt} loading="lazy" />
              </div>
              <figcaption>{c.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
