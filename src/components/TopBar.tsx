import { contact } from '../data/site'
import { useOpeningStatus } from '../hooks/useOpeningStatus'

export function TopBar() {
  const status = useOpeningStatus()
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__status">
          <span className={`topbar__dot ${status.open ? 'is-open' : 'is-closed'}`} aria-hidden />
          <span className="nowrap">{status.text}</span>
        </div>
        <div className="topbar__links">
          <a href={contact.mapsHref} target="_blank" rel="noreferrer" className="nowrap">
            {contact.street}, {contact.area}
          </a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneHref} className="topbar__phone nowrap">
            {contact.phone}
          </a>
        </div>
      </div>
    </div>
  )
}
