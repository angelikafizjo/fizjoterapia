import { services } from '../data/services'

function Services() {
  return (
    <section className="section services-section" id="uslugi">
      <div className="section-shell services-layout">
        <div className="services-intro" data-reveal>
          <p className="eyebrow">Oferta</p>
          <h2 className="section-title">Przestrzeń dla Twojego ruchu.</h2>
          <p className="section-lead">
            Terapie dobierane indywidualnie do potrzeb, historii zdrowia i aktualnego komfortu.
          </p>
        </div>
        <div className="services-list" data-reveal>
          {services.map((service) => (
            <article className="service-item" key={service.title}>
              <span className="service-icon" aria-hidden="true">·</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-meta">
                <strong>{service.price} PLN</strong>
                <span>{service.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
