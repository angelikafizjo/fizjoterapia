import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { business } from '../data/business'
import BookingLink from '../components/booking/BookingLink'

function Contact() {
  const confirmedHours = business.openingHours.filter((entry) => entry.status === 'potwierdzone')

  return (
    <section className="contact-section" id="kontakt">
      <div className="section-shell contact-panel">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">Kontakt</p>
          <h2 className="contact-title">Zacznijmy od rozmowy.</h2>
          <p className="contact-description">
            Masz pytania lub chcesz umówić wizytę? Napisz — z przyjemnością
            odpowiem i wspólnie ustalimy, co będzie dla Ciebie najlepsze.
          </p>
          <p className="contact-business-name">{business.businessName}</p>
          <address className="contact-address">
            {business.address.streetAddress}
            <br />
            {business.address.postalCode} {business.address.city}
            <br />
            Lokalizacja: {business.locationLevel}
          </address>
          <a className="contact-email" href={`tel:+48${business.phoneNumber}`}>
            <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <a className="contact-email" href={`mailto:${business.email}`}>
            <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
            {business.email}
          </a>
          <a
            className="button button-outline contact-map-link"
            href={business.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={16} aria-hidden="true" />
            Zobacz lokalizację na mapie <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <p className="clinic-only-note">Wizyty odbywają się wyłącznie w gabinecie. Brak wizyt domowych.</p>
          {confirmedHours.length > 0 && (
            <div className="opening-hours" aria-label="Potwierdzone godziny przyjęć">
              <h3>Godziny przyjęć</h3>
              <dl>
                {confirmedHours.map((entry) => (
                  <div key={entry.day}>
                    <dt>{entry.day}</dt>
                    <dd>{entry.opens}–{entry.closes}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        <BookingLink className="button button-primary contact-booking-link">
          Umów wizytę <ArrowUpRight size={16} aria-hidden="true" />
        </BookingLink>
      </div>
    </section>
  )
}

export default Contact
