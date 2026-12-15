import { HeartHandshake, Sparkles } from 'lucide-react'
import { business } from '../data/business'

function About() {
  return (
    <section className="section about-section" id="o-mnie">
      <div className="section-shell about-grid">
        <div className="about-image-wrap" data-reveal>
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1100&q=85"
            alt="Zdjęcie poglądowe: zajęcia ruchowe w jasnym studiu"
            loading="lazy"
          />
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">Poznajmy się</p>
          <h2 className="section-title">Cześć, jestem Angelika.</h2>
          {business.biography.map((paragraph) => (
            <p className="about-description" key={paragraph}>{paragraph}</p>
          ))}
          <p className="about-description">
            Główne obszary mojej pracy: {business.practiceAreas.join(', ')}.
          </p>
          <p className="about-description">
            Dodatkowe szkolenia: {business.additionalTraining.join(', ')}.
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
        </div>
      </div>
    </section>
  )
}

export default About
