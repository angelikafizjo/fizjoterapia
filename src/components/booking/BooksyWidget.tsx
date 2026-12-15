import { ArrowUpRight } from 'lucide-react'
import { business, getBooksyBookingUrl } from '../../data/business'

function BooksyWidget() {
  const booksyUrl = getBooksyBookingUrl()
  const hasUnverifiedUrl = business.booksyBookingUrl.trim().length > 0 && !booksyUrl

  if (booksyUrl) {
    return (
      <div className="booksy-widget">
        <p className="booksy-message">
          Oficjalny widget Booksy będzie można dodać po otrzymaniu kodu. Rezerwacja online jest już dostępna pod tym linkiem.
        </p>
        <a
          className="button button-primary"
          href={booksyUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Umów wizytę w Booksy <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    )
  }

  return (
    <div className="booksy-widget">
      <p className="booksy-message" role="status">
        {hasUnverifiedUrl
          ? 'Link do rezerwacji Booksy wymaga weryfikacji. Skontaktuj się e-mail, aby ustalić termin.'
          : 'Rezerwacja online przez Booksy nie jest obecnie skonfigurowana.'}
      </p>
      <p className="booksy-note">
        Oficjalny widget Booksy zostanie osadzony dopiero po otrzymaniu kodu.
      </p>
      <a className="contact-email" href={`mailto:${business.email}`}>
        Napisz e-mail, aby zapytać o termin
      </a>
      <a className="contact-email" href={`tel:+48${business.phoneNumber}`}>
        Zadzwoń: {business.phoneDisplay}
      </a>
    </div>
  )
}

export default BooksyWidget
