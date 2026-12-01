import { useState } from 'react'
import { serviceGroups, services } from '../data/services'
import {
  ClipboardCheck,
  Crosshair,
  Disc,
  Droplet,
  PackagePlus,
  ScanSearch,
  Snowflake,
  SprayCan,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { BookingTopic } from '../data/site'

const icons: Record<string, LucideIcon> = {
  service: Droplet,
  'eu-kontroll': ClipboardCheck,
  reparasjon: Wrench,
  feilsoking: ScanSearch,
  klimaanlegg: Snowflake,
  hjulstilling: Crosshair,
  dekk: Disc,
  montering: PackagePlus,
  bilpleie: SprayCan,
}


export function Services({ onBook }: { onBook: (topic: BookingTopic) => void }) {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="tjenester" className="svc">
      <div className="container svc__inner">
        <div className="svc__menu">
          {serviceGroups.map((g) => (
            <div key={g.name} className="svc__group" data-reveal>
              <div className="svc__group-head">
                <h3>{g.name}</h3>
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
                        <span className="svc__icon" aria-hidden>
                          {(() => {
                            const Icon = icons[s.slug]
                            return Icon ? <Icon size={20} strokeWidth={1.5} /> : null
                          })()}
                        </span>
                        <span className="svc__row-main">
                          <span className="svc__row-title">{s.title}</span>
                          <span className="svc__row-short">{s.short}</span>
                        </span>
                        <span className="svc__chevron" aria-hidden />
                      </button>
                      <div className="svc__panel" id={id} role="region" aria-label={s.title}>
                        <div className="svc__panel-inner">
                          <div className="svc__body">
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
                              <span className="svc__meta">Gratis lånebil mens vi jobber</span>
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
