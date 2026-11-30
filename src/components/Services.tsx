import { useState } from 'react'
import { serviceGroups, services } from '../data/services'
import { contact, type BookingTopic } from '../data/site'

const drivetrains = [
  ['Elbil', 'Batteri, høyspenning, programvare'],
  ['Hybrid', 'Både motor og elsystem'],
  ['Bensin', 'Alle årsmodeller'],
  ['Diesel', 'Også varebiler'],
]

export function Services({ onBook }: { onBook: (topic: BookingTopic) => void }) {
  const [open, setOpen] = useState<string | null>(services[0].title)

  return (
    <section id="tjenester" className="svc">
      <div className="container svc__inner">
        <aside className="svc__aside">
          <h2 className="svc__title">Hva trenger bilen din?</h2>
          <p className="svc__intro">
            Elbil, hybrid, bensin og diesel. Vi har verktøy og opplæring for alle typer, og jobber på de fleste
            bilmerker.
          </p>
          <ul className="svc__types" aria-label="Drivlinjer vi har service på">
            {drivetrains.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="svc__ask">
            Usikker på hva bilen trenger? Ring <a href={contact.phoneHref}>{contact.phone}</a>, så finner vi ut av det
            sammen.
          </p>
        </aside>

        <div className="svc__menu">
          {serviceGroups.map((g) => (
            <div key={g.name} className="svc__group">
              <div className="svc__group-head">
                <h3>{g.name}</h3>
                <span>{g.note}</span>
              </div>
              {services
                .filter((s) => s.group === g.name)
                .map((s) => {
                  const isOpen = open === s.title
                  const id = `svc-${s.topic}`
                  return (
                    <div key={s.title} className={`svc__item${isOpen ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="svc__row"
                        aria-expanded={isOpen}
                        aria-controls={id}
                        onClick={() => setOpen(isOpen ? null : s.title)}
                      >
                        <span className="svc__row-main">
                          <span className="svc__row-title">{s.title}</span>
                          <span className="svc__row-short">{s.short}</span>
                        </span>
                        <span className="svc__row-time">{s.time}</span>
                        <span className="svc__plus" aria-hidden />
                      </button>
                      <div className="svc__panel" id={id} role="region" aria-label={s.title}>
                        <div className="svc__panel-inner">
                          <div className="svc__body">
                            <p className="svc__desc">{s.description}</p>
                            <div className="svc__cols">
                              <div>
                                <span className="svc__label">Dette gjør vi</span>
                                <ul className="svc__list">
                                  {s.includes.map((it) => (
                                    <li key={it}>{it}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="svc__why">
                                <span className="svc__label svc__label--accent">Hvorfor det er viktig</span>
                                <p>{s.why}</p>
                              </div>
                            </div>
                            <div className="svc__actions">
                              <button type="button" className="btn btn--dark btn--md" onClick={() => onBook(s.topic)}>
                                Bestill {s.bookLabel}
                              </button>
                              <span className="svc__meta">{s.time} · Gratis lånebil</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
          ))}
          <p className="svc__note">
            Vi bruker anerkjente kvalitetsdeler, eller originaldeler hvis du ønsker det. Ett års garanti på deler og
            arbeid.
          </p>
        </div>
      </div>
    </section>
  )
}
