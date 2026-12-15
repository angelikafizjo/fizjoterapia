import { business } from '../data/business'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  '@id': `${business.websiteUrl}#business`,
  name: business.businessName,
  url: business.websiteUrl,
  email: business.email,
  telephone: `+48${business.phoneNumber}`,
  logo: business.logoUrl,
  description: [
    ...business.biography,
    `Główne obszary pracy: ${business.practiceAreas.join(', ')}.`,
    `Dodatkowe szkolenia: ${business.additionalTraining.join(', ')}.`,
  ].join(' '),
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.streetAddress,
    postalCode: business.address.postalCode,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    addressCountry: business.address.countryCode,
  },
  openingHoursSpecification: business.openingHours
    .filter((entry) => entry.status === 'potwierdzone')
    .map((entry) => {
      const dayMap = {
        Wtorek: 'Tuesday',
        Środa: 'Wednesday',
        Czwartek: 'Thursday',
        Piątek: 'Friday',
      } as const
      const day = dayMap[entry.day as keyof typeof dayMap]

      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${day}`,
        opens: entry.opens,
        closes: entry.closes,
      }
    }),
}

function LocalBusinessSchema() {
  return (
    <script type="application/ld+json">
      {JSON.stringify(structuredData)}
    </script>
  )
}

export default LocalBusinessSchema
