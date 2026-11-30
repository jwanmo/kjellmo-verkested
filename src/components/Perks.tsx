import { perks } from '../data/site'

export function Perks() {
  return (
    <section className="perks">
      <ul className="container perks__inner">
        {perks.map((p) => (
          <li key={p} className="nowrap">
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}
