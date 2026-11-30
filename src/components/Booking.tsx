import { useState } from 'react'
import { bookingTopics, contact, type BookingTopic } from '../data/site'

interface Props {
  picked: BookingTopic[]
  onToggle: (topic: BookingTopic) => void
  onClearPicked: () => void
}


export function Booking({ picked, onToggle, onClearPicked }: Props) {
  const [plate, setPlate] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [loaner, setLoaner] = useState(true)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)

  const ready = plate.trim().length >= 4 && phone.trim().length >= 8 && name.trim().length > 0

  // UI only: no request is sent, the confirmation is shown locally.
  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (ready) setSent(true)
    else setTried(true)
  }

  function reset() {
    setSent(false)
    setTried(false)
    setPlate('')
    setName('')
    setPhone('')
    setDetails('')
    onClearPicked()
  }

  const label = !ready && tried ? 'Fyll inn reg.nr, navn og telefon' : 'Send forespørsel'

  return (
    <section id="bestill" className="container booking">
      <div>
        <h2 className="booking__title">Bestill time</h2>
        <p className="booking__lead">
          Fyll inn reg.nr og hva du trenger, så ringer vi deg tilbake med tid og pris. Haster det? Ring oss direkte.
        </p>
        <a href={contact.phoneHref} className="booking__phone">
          {contact.phone}
        </a>
        <div className="booking__hours">{contact.hours}</div>
      </div>

      <div className="booking__card">
        {!sent ? (
          <form className="booking__form" onSubmit={submit} noValidate>
            <label className="field">
              <span className="field__label">Registreringsnummer</span>
              <div className="plate">
                <div className="plate__country" aria-hidden>
                  <svg className="plate__flag" viewBox="0 0 22 16" width="22" height="16">
                    <rect width="22" height="16" fill="#BA0C2F" />
                    <path d="M6 0h4v16H6zM0 6h22v4H0z" fill="#fff" />
                    <path d="M7 0h2v16H7zM0 7h22v2H0z" fill="#00205B" />
                  </svg>
                  N
                </div>
                <input
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                  placeholder="AB 12345"
                  maxLength={8}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                />
              </div>
            </label>

            <fieldset className="field">
              <legend className="field__label">Hva gjelder det?</legend>
              <div className="chips">
                {bookingTopics.map((t) => {
                  const on = picked.includes(t)
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      className={`chip${on ? ' is-on' : ''}`}
                      onClick={() => onToggle(t)}
                    >
                      {t}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label className="field">
              <span className="field__label">Beskriv kort hva det gjelder</span>
              <textarea
                className="box-input"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                maxLength={500}
                placeholder="F.eks. bytte bremseklosser foran, oljeskift, eller det piper når jeg bremser"
              />
            </label>

            <div className="booking__row">
              <label className="field field--tight">
                <span className="field__label">Navn</span>
                <input className="line-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label className="field field--tight">
                <span className="field__label">Telefon</span>
                <input
                  className="line-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  type="tel"
                  autoComplete="tel"
                />
              </label>
            </div>

            <label className="checkbox">
              <input type="checkbox" checked={loaner} onChange={() => setLoaner((v) => !v)} />
              Jeg ønsker gratis lånebil
            </label>

            <button type="submit" className={`booking__submit${ready ? ' is-ready' : ''}`}>
              <span>{label}</span>
            </button>
          </form>
        ) : (
          <div className="booking__done" role="status">
            <span className="booking__done-kicker">Forespørsel sendt</span>
            <div className="booking__done-title">Takk, {name.trim().split(' ')[0]}.</div>
            <p>
              Vi ringer deg på {phone} innen én arbeidsdag for å avtale tid for {plate.toUpperCase()}.
            </p>
            <div className="booking__done-summary">
              {(picked.length ? picked.join(' · ') : 'Ikke spesifisert') + (loaner ? ' · Lånebil ønsket' : '')}
            </div>
            {details.trim() && <blockquote className="booking__done-details">{details.trim()}</blockquote>}
            <button type="button" className="btn btn--outline-dark" onClick={reset}>
              Ny bestilling
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
