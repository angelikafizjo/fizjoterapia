import { ArrowDown, ArrowUpRight, Leaf } from 'lucide-react'
import { business } from '../data/business'
import BookingLink from '../components/booking/BookingLink'

function Hero() {
  return (
    <section className="hero-section" id="poczatek">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <img
            className="hero-logo"
            src={`${import.meta.env.BASE_URL}images/logo-angelika.png`}
            alt={`${business.professionalName} — Fizjoterapia`}
          />
          <p className="eyebrow">Fizjoterapia · indywidualne podejście</p>
          <h1 className="hero-title">
            Wróć do ruchu,<br />
            który daje <em>swobodę.</em>
          </h1>
          <p className="hero-description">
            Fizjoterapia dopasowana do Ciebie i Twoich potrzeb. Spokojnie, uważnie,
            w tempie, które pozwala poczuć się pewniej w swoim ciele.
          </p>
          <div className="hero-actions">
            <BookingLink className="button button-primary">
              Umów wizytę <ArrowUpRight size={16} aria-hidden="true" />
            </BookingLink>
            <a className="button button-outline" href="#uslugi">
              Poznaj ofertę <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-image-wrap" data-reveal>
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85"
            alt="Zdjęcie poglądowe: ćwiczenie ruchowe w jasnym wnętrzu"
          />
          <span className="hero-image-frame" aria-hidden="true" />
          <span className="hero-bloom" aria-hidden="true" />
          <div className="hero-image-note">
            <Leaf size={21} strokeWidth={1.5} aria-hidden="true" />
            <span><strong>Ruch w Twoim rytmie</strong>Uważność na Twoje potrzeby</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
