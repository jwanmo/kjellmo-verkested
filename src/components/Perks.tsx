import { perks } from '../data/site'

export function Perks() {
  return (
    <section className="perks" aria-label="Dette får du hos oss">
      <ul className="container perks__inner">
        {perks.map((p) => (
          <li key={p} data-reveal>
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}
