import BooksyWidget from './BooksyWidget'

function BookingSection() {
  return (
    <section className="section booking-section" id="rezerwacja">
      <div className="section-shell booking-layout">
        <div className="booking-copy" data-reveal>
          <p className="eyebrow">Rezerwacja online</p>
          <h2 className="section-title">Umów wizytę</h2>
          <p className="section-lead">
            Zarezerwuj dogodny termin wizyty online. Wybierz usługę i termin bez
            konieczności kontaktu telefonicznego.
          </p>
        </div>
        <div data-reveal>
          <BooksyWidget />
        </div>
      </div>
    </section>
  )
}

export default BookingSection
