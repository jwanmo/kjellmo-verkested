import { contact } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="nowrap">KjellemoBil AS · Org.nr {contact.orgNr}</span>
        <span className="nowrap">Del av BilXtra-kjeden</span>
      </div>
    </footer>
  )
}
