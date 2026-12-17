import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { business } = await vite.ssrLoadModule('/src/data/business.ts')
  const getDurationMinutes = (duration) => {
    const match = /^(\d+)\s+minut(?:a|y)?$/.exec(duration)
    if (!match) {
      throw new Error(`Unrecognized service duration: "${duration}"`)
    }
    return Number(match[1])
  }

  const services = business.services.map((service) => ({
    name: service.title,
    duration_minutes: getDurationMinutes(service.duration),
    price: service.price,
    currency: 'PLN',
    description: service.description,
  }))

  const packages = business.packages.map((item) => {
    const service = business.services.find(
      (entry) => entry.title === item.serviceTitle,
    )
    if (!service) {
      throw new Error(`Package references an unknown service: "${item.serviceTitle}"`)
    }

    const totalTreatments = item.hasFourPlusOnePromotion
      ? business.bookingPolicy.fourPlusOne.totalTreatments
      : item.treatmentCount
    if (!totalTreatments) {
      throw new Error(`Package has no treatment count: "${item.title}"`)
    }
    const freeTreatments = item.hasFourPlusOnePromotion
      ? totalTreatments - business.bookingPolicy.fourPlusOne.paidTreatments
      : 0

    return {
      name: item.title,
      service_name: service.title,
      treatment_duration_minutes: getDurationMinutes(service.duration),
      treatment_count: totalTreatments,
      paid_treatment_count: totalTreatments - freeTreatments,
      free_treatment_count: freeTreatments,
      total_price: item.price,
      currency: 'PLN',
      validity_months: business.bookingPolicy.packageValidityMonths,
    }
  })

  const businessInfo = {
    schema_version: '1.0',
    data_updated_at: new Date().toISOString(),
    business: {
      name: business.businessName,
      practice_areas: business.practiceAreas,
      patient_approach: business.patientApproach,
    },
    contact: {
      phone: business.phoneDisplay,
      email: business.email,
      booking_url: business.booksyBookingUrl,
    },
    location: {
      street_address: business.address.streetAddress,
      postal_code: business.address.postalCode,
      city: business.address.city,
      country: business.address.country,
      floor: business.locationLevel,
      confirmed_opening_hours: business.openingHours
        .filter((entry) => entry.status === 'potwierdzone')
        .map(({ day, opens, closes }) => ({ day, opens, closes })),
    },
    professional: {
      name: business.professionalName,
      biography: business.biography,
      additional_training: business.additionalTraining,
    },
    services,
    packages,
    booking: {
      methods: business.bookingPolicy.cancellationMethods,
      cancellation_deadline_hours:
        business.bookingPolicy.cancellationDeadlineHours,
    },
    policies: {
      package_validity_months: business.bookingPolicy.packageValidityMonths,
      missed_package_appointment_forfeits_treatment:
        business.bookingPolicy.packageMissedAppointmentForfeitsTreatment,
    },
    website: {
      url: business.websiteUrl,
      sections: {
        home: `${business.websiteUrl}#poczatek`,
        about: `${business.websiteUrl}#o-mnie`,
        services: `${business.websiteUrl}#uslugi`,
        contact: `${business.websiteUrl}#kontakt`,
        booking: `${business.websiteUrl}#rezerwacja`,
      },
    },
  }

  const outputPath = resolve(vite.config.root, 'public/business-info.json')
  await writeFile(outputPath, `${JSON.stringify(businessInfo, null, 2)}\n`, 'utf8')
  console.log(`Synchronized ${outputPath}`)
} finally {
  await vite.close()
}
