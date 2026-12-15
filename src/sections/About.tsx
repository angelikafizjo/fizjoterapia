import { ArrowDown, HeartHandshake, Sparkles } from 'lucide-react'
import { business } from '../data/business'

function About() {
  return (
    <section className="section about-section" id="o-mnie">
      <div className="section-shell about-grid">
        <div className="about-image-wrap" data-reveal>
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1100&q=85"
            alt="Zdjęcie poglądowe osoby wykonującej ćwiczenia ruchowe"
            loading="lazy"
          />
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">Poznajmy się</p>
          <h2 className="section-title">Cześć, jestem Angelika.</h2>
          <p className="about-description">
            Jestem mgr Angelika Pawluk – fizjoterapeutka z blisko 10-letnim doświadczeniem. Ukończyłam Wyższą Szkołę Fizjoterapii na jednolitych studiach magisterskich.
          </p>
          <p className="about-description">
            Specjalizuję się w fizjoterapii ortopedycznej, przeciwbólowej oraz masażu leczniczym. Stale poszerzam swoje kompetencje również poprzez szkolenia z zakresu FOI i pinoterapii.
          </p>
          <div className="about-values">
            <div className="about-value">
              <HeartHandshake size={20} strokeWidth={1.6} aria-hidden="true" />
              <span><strong>Indywidualnie</strong>{business.patientApproach[0]}</span>
            </div>
            <div className="about-value">
              <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
              <span><strong>Uważnie</strong>{business.patientApproach[1]}</span>
            </div>
          </div>
          <p className="about-description">{business.patientApproach[2]}</p>
          <a className="button button-outline about-cta" href="#wspolpraca">
            Dowiedz się więcej <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
