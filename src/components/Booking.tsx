import { useState } from 'react'
import { bookingTopics, contact, type BookingTopic } from '../data/site'

export interface BookingRequest {
  plate: string
  name: string
  phone: string
  topics: BookingTopic[]
  loaner: boolean
}

interface Props {
  picked: BookingTopic[]
  onToggle: (topic: BookingTopic) => void
  onClearPicked: () => void
}

const endpoint = import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined

/**
 * Sends the request to VITE_BOOKING_ENDPOINT as JSON when configured.
 * Without an endpoint (e.g. the client preview) it only shows the confirmation.
 */
async function sendBooking(req: BookingRequest) {
  if (!endpoint) return
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  })
  if (!res.ok) throw new Error(`Booking failed: ${res.status}`)
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Booking({ picked, onToggle, onClearPicked }: Props) {
  const [plate, setPlate] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loaner, setLoaner] = useState(true)
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const ready = plate.trim().length >= 4 && phone.trim().length >= 8 && name.trim().length > 0

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!ready) {
      setTried(true)
      return
    }
    setStatus('sending')
    try {
      await sendBooking({ plate: plate.trim(), name: name.trim(), phone: phone.trim(), topics: picked, loaner })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function reset() {
    setStatus('idle')
    setTried(false)
    setPlate('')
    setName('')
    setPhone('')
    onClearPicked()
  }

  const label =
    status === 'sending'
      ? 'Sender …'
      : status === 'error'
        ? `Noe gikk galt. Prøv igjen eller ring ${contact.phone}`
        : !ready && tried
          ? 'Fyll inn reg.nr, navn og telefon'
          : 'Send forespørsel'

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
        {status !== 'sent' ? (
          <form className="booking__form" onSubmit={submit} noValidate>
            <label className="field">
              <span className="field__label">Registreringsnummer</span>
              <div className="plate">
                <div className="plate__country" aria-hidden>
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

            <button
              type="submit"
              className={`booking__submit${ready ? ' is-ready' : ''}`}
              disabled={status === 'sending'}
            >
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
            <button type="button" className="btn btn--outline-dark" onClick={reset}>
              Ny bestilling
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
