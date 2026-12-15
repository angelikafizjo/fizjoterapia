import { ArrowDown, CalendarDays, Flower2, HandHeart, HeartPulse, Leaf, Sparkles, UserRound } from 'lucide-react'
import BookingLink from '../components/booking/BookingLink'
import ruchZdjecie from '../assets/images/ruch-zdjecie.jpeg'

const benefits = [
  { label: 'Profesjonalna opieka', Icon: HeartPulse },
  { label: 'Indywidualne podejście', Icon: UserRound },
  { label: 'Skuteczne metody terapii', Icon: HandHeart },
  { label: 'Komfortowa atmosfera', Icon: Sparkles },
]

function Hero() {
  return (
    <section className="hero-section" id="poczatek">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <p className="eyebrow">FIZJOTERAPIA · INDYWIDUALNE PODEJŚCIE</p>
          <h1 className="hero-title">
            Wróć do ruchu, który daje <em>swobodę.</em>
          </h1>
          <p className="hero-description">
            Fizjoterapia dopasowana do Ciebie i Twoich potrzeb. Spokojnie, uważnie, w tempie, które pozwala poczuć się pewniej w swoim ciele.
          </p>
          <div className="hero-actions">
            <BookingLink className="button button-primary">
              Umów wizytę <CalendarDays size={16} aria-hidden="true" />
            </BookingLink>
            <a className="button button-outline" href="#uslugi">
              Poznaj ofertę <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-image-wrap" data-reveal>
          <img
            className="hero-image"
            src={ruchZdjecie}
            alt="Fizjoterapeutka prowadząca ćwiczenie ruchowe i oceniająca kolano pacjentki"
          />
          <span className="hero-image-frame" aria-hidden="true" />
          <Flower2 className="hero-bloom" aria-hidden="true" />
          <div className="hero-image-note">
            <Leaf size={21} strokeWidth={1.5} aria-hidden="true" />
            <span><strong>Ruch w Twoim rytmie</strong>Uważność na Twoje potrzeby</span>
          </div>
        </div>
      </div>
      <div className="benefits-strip page-shell" aria-label="Korzyści z opieki">
        {benefits.map(({ label, Icon }) => (
          <div className="benefit-item" key={label}>
            <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
