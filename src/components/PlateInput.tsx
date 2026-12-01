interface Props {
  id?: string
  value: string
  onChange: (v: string) => void
  onBlur?: () => void
  invalid?: boolean
  describedBy?: string
  required?: boolean
}

/** Norwegian licence plate styled input: flag + N strip on the left. */
export function PlateInput({ id, value, onChange, onBlur, invalid, describedBy, required }: Props) {
  return (
    <div className={`plate${invalid ? ' is-invalid' : ''}`}>
      <div className="plate__country" aria-hidden>
        <svg className="plate__flag" viewBox="0 0 22 16" width="22" height="16">
          <rect width="22" height="16" fill="#BA0C2F" />
          <path d="M6 0h4v16H6zM0 6h22v4H0z" fill="#fff" />
          <path d="M7 0h2v16H7zM0 7h22v2H0z" fill="#00205B" />
        </svg>
        N
      </div>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        placeholder="AB 12345"
        maxLength={8}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-label="Registreringsnummer"
      />
    </div>
  )
}
