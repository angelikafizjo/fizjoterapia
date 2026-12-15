import { business } from '../data/business'

const footerNavigation = [
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Pakiety', href: '#pakiety' },
  { label: 'Współpraca', href: '#wspolpraca' },
  { label: 'Kontakt', href: '#kontakt' },
]

const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand" href="#poczatek">
              <img
                className="footer-logo"
                src={`${import.meta.env.BASE_URL}images/logo-angelika.png`}
                alt={`${business.professionalName} — Fizjoterapia`}
              />
            </a>
            <span className="footer-address">
              {business.address.streetAddress}, {business.address.postalCode} {business.address.city}, {business.locationLevel}
            </span>
            <a className="footer-contact" href={`tel:+48${business.phoneNumber}`}>
              {business.phoneDisplay}
            </a>
            <a className="footer-contact" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </div>
          <nav className="footer-links" aria-label="Nawigacja w stopce">
            {footerNavigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {copyrightYear} {business.businessName}</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
