import { useState } from 'react'
import { services } from '../data/services'
import type { BookingTopic } from '../data/site'

export function Services({ onBook }: { onBook: (topic: BookingTopic) => void }) {
  const [active, setActive] = useState(0)
  const cur = services[active]

  return (
    <section id="tjenester" className="services">
      <div className="container services__inner">
        <div className="services__head">
          <h2 className="services__title">Hva trenger bilen din?</h2>
          <p className="services__intro">
            Elbil, hybrid, bensin og diesel. Vi har verktøy og opplæring for alle typer, og jobber på de fleste
            bilmerker.
          </p>
        </div>

        <div className="services__panel">
          <div className="services__list" role="tablist" aria-label="Tjenester" aria-orientation="vertical">
            {services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`svc-tab-${i}`}
                aria-selected={i === active}
                aria-controls="svc-detail"
                className={`services__row${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="services__row-title">{s.title}</span>
                <span className="services__row-short">{s.short}</span>
              </button>
            ))}
          </div>

          <div className="services__detail" id="svc-detail" role="tabpanel" aria-labelledby={`svc-tab-${active}`}>
            <div className="services__detail-head">
              <h3>{cur.title}</h3>
              <p>{cur.description}</p>
            </div>
            <div className="services__cols">
              <div className="services__includes">
                <span className="services__label">Dette gjør vi</span>
                <ul>
                  {cur.includes.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              <div className="services__why">
                <span className="services__label services__label--accent">Hvorfor det er viktig</span>
                <p>{cur.why}</p>
              </div>
            </div>
            <div className="services__footer">
              <button type="button" className="btn btn--dark btn--md" onClick={() => onBook(cur.topic)}>
                Bestill {cur.bookLabel}
              </button>
              <span className="services__meta nowrap">{cur.time} · Gratis lånebil</span>
            </div>
          </div>
        </div>

        <p className="services__note">
          Vi bruker anerkjente kvalitetsdeler, eller originaldeler hvis du ønsker det. Ett års garanti på deler og
          arbeid.
        </p>
      </div>
    </section>
  )
}
