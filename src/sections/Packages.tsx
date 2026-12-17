import { Fragment } from "react";
import { business } from "../data/business";

function Packages() {
  const { bookingPolicy } = business;
  const phoneMethodIndex =
    bookingPolicy.cancellationMethods.indexOf("telefonicznie");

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
              <p className="package-terms">
                {item.hasFourPlusOnePromotion
                  ? `${bookingPolicy.fourPlusOne.totalTreatments} zabiegów: ${bookingPolicy.fourPlusOne.paidTreatments} płatne i ${bookingPolicy.fourPlusOne.totalTreatments - bookingPolicy.fourPlusOne.paidTreatments} gratis.`
                  : `Pakiet obejmuje ${item.treatmentCount} zabiegi.`}
              </p>
              <p className="package-validity">
                Ważność: {bookingPolicy.packageValidityMonths} miesiące
              </p>
              {item.note && <p className="package-note">{item.note}</p>}
            </article>
          ))}
        </div>
        <div className="booking-rules" id="zasady-rezerwacji">
          <p className="eyebrow">Przed wizytą</p>
          <h3>Zasady rezerwacji i odwoływania wizyt</h3>
          <p>
            Jeśli nie możesz pojawić się na umówionej wizycie, prosimy o jej
            odwołanie najpóźniej {bookingPolicy.cancellationDeadlineHours}{" "}
            godziny przed planowanym terminem. Możesz zrobić to{" "}
            {bookingPolicy.cancellationMethods.map((method, index) => (
              <Fragment key={method}>
                {index > 0 && (index === phoneMethodIndex ? " lub " : ", ")}
                {method === "Booksy" ? (
                  "za pośrednictwem Booksy"
                ) : (
                  <>
                    telefonicznie pod numerem{" "}
                    <a href={`tel:+48${business.phoneNumber}`}>
                      {business.phoneDisplay}
                    </a>
                  </>
                )}
              </Fragment>
            ))}
            .
          </p>
          <p>
            Pakiety zabiegów są ważne przez{" "}
            {bookingPolicy.packageValidityMonths} miesiące.
          </p>
          {bookingPolicy.packageMissedAppointmentForfeitsTreatment && (
            <p>
              W przypadku nieodwołania wizyty z pakietu co najmniej{" "}
              {bookingPolicy.cancellationDeadlineHours} godziny wcześniej,
              zabieg z pakietu przepada i zostaje odjęty z pakietu.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Packages;
