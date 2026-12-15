import { business } from '../data/business'

function Packages() {
  return (
    <section className="section packages-section" id="pakiety">
      <div className="section-shell">
        <div className="packages-heading" data-reveal>
          <p className="eyebrow">Korzyści z regularnej terapii</p>
          <h2 className="section-title">Pakiety zabiegów</h2>
        </div>
        <div className="packages-grid" data-reveal>
          {business.packages.map((item) => (
            <article className="package-card" key={item.title}>
              <h3>{item.title}</h3>
              <p className="package-price">{item.price} PLN</p>
              {item.note && <p className="package-note">{item.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages
