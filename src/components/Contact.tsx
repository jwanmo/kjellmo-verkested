import { contact } from '../data/site'

export function Contact() {
  return (
    <section id="kontakt" className="contact">
      <div className="container contact__inner">
        <div className="contact__col" data-reveal>
          <span className="eyebrow">Besøk oss</span>
          <a href={contact.mapsHref} target="_blank" rel="noreferrer" className="contact__big">
            {contact.street}
            <br />
            {contact.postal}
          </a>
          <span className="contact__sub">I Sørlandsparken, rett ved E18.</span>
        </div>
        <div className="contact__col" data-reveal>
          <span className="eyebrow">Åpningstider</span>
          <span className="contact__big">
            Man–fre
            <br />
            08:00–16:00
          </span>
          <span className="contact__sub">Lørdag og søndag stengt.</span>
        </div>
        <div className="contact__col" data-reveal>
          <span className="eyebrow">Kontakt</span>
          <a href={contact.phoneHref} className="contact__big">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="contact__mail">
            {contact.email}
          </a>
          <a href={contact.facebook} target="_blank" rel="noreferrer" className="contact__sub">
            Facebook
          </a>
        </div>
      </div>
    </section>
  )
}
