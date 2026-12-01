import { useEffect, useRef, useState } from 'react'
import { bookingTopics, contact, type BookingTopic } from '../data/site'
import { PlateInput } from './PlateInput'

interface Props {
  picked: BookingTopic[]
  onToggle: (topic: BookingTopic) => void
  onClearPicked: () => void
}

type Field = 'plate' | 'details' | 'name' | 'phone'

const fieldOrder: Field[] = ['plate', 'details', 'name', 'phone']

const fieldLabel: Record<Field, string> = {
  plate: 'Registreringsnummer',
  details: 'Beskrivelse',
  name: 'Navn',
  phone: 'Telefon',
}

function validate(v: Record<Field, string>): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {}
  const plate = v.plate.replace(/\s/g, '')
  if (!plate) errors.plate = 'Skriv inn registreringsnummeret'
  else if (plate.length < 4) errors.plate = 'Sjekk registreringsnummeret, for eksempel AB 12345'

  const words = v.details.trim().split(/\s+/).filter((w) => /\p{L}/u.test(w))
  if (!v.details.trim()) errors.details = 'Beskriv kort hva det gjelder'
  else if (words.length < 2) errors.details = 'Skriv litt mer, minst to ord'

  const letters = (v.name.match(/\p{L}/gu) ?? []).length
  if (!v.name.trim()) errors.name = 'Skriv inn navnet ditt'
  else if (letters < 2) errors.name = 'Skriv inn hele navnet ditt'

  const digits = v.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Skriv inn telefonnummeret ditt'
  else if (digits.length < 8) errors.phone = 'Telefonnummeret må ha minst 8 siffer'

  return errors
}

function Req() {
  return (
    <>
      <span className="req" aria-hidden>
        *
      </span>
      <span className="sr-only"> (må fylles ut)</span>
    </>
  )
}

export function Booking({ picked, onToggle, onClearPicked }: Props) {
  const [plate, setPlate] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [loaner, setLoaner] = useState(false)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const sentOnce = useRef(false)

  // The confirmation is much shorter than the form, so after sending (and after
  // "Ny bestilling") bring the card back under the sticky header.
  useEffect(() => {
    if (!sent && !sentOnce.current) return
    sentOnce.current = true
    const card = cardRef.current
    if (!card) return
    const header = document.querySelector('.nav')?.getBoundingClientRect().height ?? 0
    const top = card.getBoundingClientRect().top + window.scrollY - header - 16
    window.scrollTo({ top, behavior: 'smooth' })
    if (sent) doneRef.current?.focus({ preventScroll: true })
  }, [sent])

  const errors = validate({ plate, details, name, phone })
  const missing = fieldOrder.filter((f) => errors[f])
  const ready = missing.length === 0
  const show = (f: Field) => Boolean((tried || touched[f]) && errors[f])
  const touch = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }))
  const errId = (f: Field) => (show(f) ? `err-${f}` : undefined)

  // UI only: no request is sent, the confirmation is shown locally.
  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (ready) {
      setSent(true)
      return
    }
    setTried(true)
    const el = formRef.current?.querySelector<HTMLElement>(`#booking-${missing[0]}`)
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  function reset() {
    setSent(false)
    setTried(false)
    setTouched({})
    setPlate('')
    setName('')
    setPhone('')
    setDetails('')
    setLoaner(false)
    onClearPicked()
  }

  return (
    <section id="bestill" className="container booking">
      <div>
        <h2 className="booking__title">Bestill time</h2>
        <p className="booking__lead">Vi ringer deg tilbake med tid og pris.</p>
        <a href={contact.phoneHref} className="booking__phone">
          {contact.phone}
        </a>
        <div className="booking__hours">{contact.hours}</div>
      </div>

      <div className="booking__card" data-reveal ref={cardRef}>
        {!sent ? (
          <form ref={formRef} className="booking__form" onSubmit={submit} noValidate>
            <p className="booking__required-note">
              Felt merket med{' '}
              <span className="req" aria-hidden>
                *
              </span>{' '}
              må fylles ut
            </p>

            <div className="field">
              <label className="field__label" htmlFor="booking-plate">
                Registreringsnummer
                <Req />
              </label>
              <PlateInput
                id="booking-plate"
                value={plate}
                onChange={setPlate}
                onBlur={touch('plate')}
                invalid={show('plate')}
                describedBy={errId('plate')}
                required
              />
              <span className="field__error" id="err-plate" aria-live="polite">
                {show('plate') ? errors.plate : ''}
              </span>
            </div>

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

            <div className="field">
              <label className="field__label" htmlFor="booking-details">
                Beskriv kort hva det gjelder
                <Req />
              </label>
              <textarea
                id="booking-details"
                className={`box-input${show('details') ? ' is-invalid' : ''}`}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                onBlur={touch('details')}
                rows={3}
                maxLength={500}
                required
                aria-invalid={show('details') || undefined}
                aria-describedby={errId('details')}
                placeholder="F.eks. bytte bremseklosser foran, oljeskift, eller det piper når jeg bremser"
              />
              <span className="field__error" id="err-details" aria-live="polite">
                {show('details') ? errors.details : ''}
              </span>
            </div>

            <div className="booking__row">
              <div className="field field--tight">
                <label className="field__label" htmlFor="booking-name">
                  Navn
                  <Req />
                </label>
                <input
                  id="booking-name"
                  className={`line-input${show('name') ? ' is-invalid' : ''}`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={touch('name')}
                  autoComplete="name"
                  required
                  aria-invalid={show('name') || undefined}
                  aria-describedby={errId('name')}
                />
                <span className="field__error" id="err-name" aria-live="polite">
                  {show('name') ? errors.name : ''}
                </span>
              </div>
              <div className="field field--tight">
                <label className="field__label" htmlFor="booking-phone">
                  Telefon
                  <Req />
                </label>
                <input
                  id="booking-phone"
                  className={`line-input${show('phone') ? ' is-invalid' : ''}`}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={touch('phone')}
                  inputMode="tel"
                  type="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={show('phone') || undefined}
                  aria-describedby={errId('phone')}
                />
                <span className="field__error" id="err-phone" aria-live="polite">
                  {show('phone') ? errors.phone : ''}
                </span>
              </div>
            </div>

            <label className="checkbox">
              <input type="checkbox" checked={loaner} onChange={() => setLoaner((v) => !v)} />
              Jeg ønsker gratis lånebil
            </label>

            {tried && !ready && (
              <div className="booking__summary" role="alert">
                {missing.length === 1 ? 'Ett felt mangler' : `${missing.length} felt mangler`}:{' '}
                {missing.map((f) => fieldLabel[f]).join(', ')}
              </div>
            )}

            <button type="submit" className={`booking__submit${ready ? ' is-ready' : ''}`}>
              <span>Send forespørsel</span>
            </button>
          </form>
        ) : (
          <div className="booking__done" role="status" tabIndex={-1} ref={doneRef}>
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
