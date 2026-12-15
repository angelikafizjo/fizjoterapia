export type BusinessAddress = {
  streetAddress: string
  postalCode: string
  city: string
  region: string
  country: string
  countryCode: string
}

export type OpeningHoursEntry = {
  day: 'Poniedziałek' | 'Wtorek' | 'Środa' | 'Czwartek' | 'Piątek' | 'Sobota' | 'Niedziela'
  status: 'potwierdzone' | 'do-potwierdzenia'
  opens?: string
  closes?: string
}

export type Service = {
  title: string
  duration: string
  price: number
  description: string
}

export type TreatmentPackage = {
  title: string
  price: number
  note?: string
}

export type BusinessConfig = {
  businessName: string
  professionalName: string
  email: string
  address: BusinessAddress
  locationLevel: string
  websiteUrl: string
  logoUrl: string
  googleMapsSearchUrl: string
  booksyBookingUrl: string
  phoneNumber: string
  phoneDisplay: string
  openingHours: OpeningHoursEntry[]
  biography: string[]
  practiceAreas: string[]
  patientApproach: string[]
  services: Service[]
  packages: TreatmentPackage[]
  socialMediaUrl: string
}

const address: BusinessAddress = {
  streetAddress: 'ul. L. Rydygiera 5',
  postalCode: '50-248',
  city: 'Wrocław',
  region: 'Lower Silesia',
  country: 'Poland',
  countryCode: 'PL',
}

const websiteUrl = 'https://grzegorzpawluk.github.io/fizjoterapia-angelika/'
const mapsSearch = new URL('https://www.google.com/maps/search/')
mapsSearch.searchParams.set('api', '1')
mapsSearch.searchParams.set(
  'query',
  `${address.streetAddress}, ${address.postalCode} ${address.city}, ${address.country}`,
)

export const business: BusinessConfig = {
  businessName: 'Fizjoterapia Angelika Pawluk',
  professionalName: 'mgr Angelika Pawluk',
  email: 'angelikapawlukfizjo@gmail.com',
  address,
  locationLevel: 'parter',
  websiteUrl,
  logoUrl: `${websiteUrl}images/logo-angelika.png`,
  googleMapsSearchUrl: mapsSearch.toString(),
  booksyBookingUrl: '',
  phoneNumber: '724505388',
  phoneDisplay: '724 505 388',
  openingHours: [
    { day: 'Poniedziałek', status: 'do-potwierdzenia' },
    { day: 'Wtorek', status: 'potwierdzone', opens: '08:00', closes: '16:00' },
    { day: 'Środa', status: 'potwierdzone', opens: '12:00', closes: '20:00' },
    { day: 'Czwartek', status: 'potwierdzone', opens: '14:00', closes: '20:00' },
    { day: 'Piątek', status: 'potwierdzone', opens: '13:00', closes: '18:00' },
    { day: 'Sobota', status: 'do-potwierdzenia' },
    { day: 'Niedziela', status: 'do-potwierdzenia' },
  ],
  biography: [
    'Jestem mgr fizjoterapii i mam blisko 10 lat doświadczenia.',
    'Ukończyłam jednolite studia magisterskie na kierunku fizjoterapia w Wyższej Szkole Fizjoterapii.',
    'W swojej pracy koncentruję się na fizjoterapii ortopedycznej, fizjoterapii przeciwbólowej oraz terapii manualnej i masażu leczniczym.',
  ],
  practiceAreas: [
    'Fizjoterapia ortopedyczna',
    'Fizjoterapia przeciwbólowa',
    'Masaż leczniczy',
  ],
  patientApproach: [
    'Dopasowuję leczenie do potrzeb pacjenta i jego historii medycznej.',
    'Słucham uważnie i staram się zrozumieć oczekiwania oraz przyczyny problemu.',
    'Łączę wiedzę zawodową, doświadczenie i indywidualne podejście.',
  ],
  services: [
    {
      title: 'Masaż leczniczy całościowy',
      duration: '55 minut',
      price: 180,
      description: 'Masaż leczniczy całościowy, którego celem jest zmniejszenie dolegliwości bólowych, rozluźnienie napiętych mięśni oraz poprawa funkcjonowania organizmu. Pomaga przy bólach, napięciach mięśniowych i przeciążeniach wynikających z codziennego trybu życia. Indywidualnie dobrane techniki masażu wspierają regenerację, poprawiają krążenie i przywracają komfort ruchu.',
    },
    {
      title: 'Masaż leczniczy częściowy',
      duration: '30 minut',
      price: 110,
      description: 'Masaż leczniczy częściowy, którego celem jest zmniejszenie dolegliwości bólowych, rozluźnienie napiętych mięśni oraz poprawa funkcjonowania organizmu. Pomaga przy bólach, napięciach mięśniowych i przeciążeniach wynikających z codziennego trybu życia. Indywidualnie dobrane techniki masażu wspierają regenerację, poprawiają krążenie i przywracają komfort ruchu.',
    },
    {
      title: 'Masaż terapeutyczny pleców',
      duration: '45 minut',
      price: 180,
      description: 'Masaż terapeutyczny pleców skupia się na redukcji napięć mięśniowych oraz łagodzeniu bólu w obrębie kręgosłupa, karku i barków. Jest szczególnie polecany osobom prowadzącym siedzący tryb życia, odczuwającym sztywność pleców lub przeciążenie mięśni. Odpowiednio dobrane techniki pomagają rozluźnić tkanki, poprawić ruchomość i przynieść ulgę.',
    },
    {
      title: 'Masaż leczniczy stóp',
      duration: '40 minut',
      price: 150,
      description: 'Masaż leczniczy stóp to zabieg ukierunkowany na rozluźnienie tkanek, poprawę miejscowego krążenia oraz zmniejszenie napięcia i dyskomfortu. Może przynieść ulgę zmęczonym, obolałym stopom, szczególnie po długotrwałym staniu, chodzeniu lub intensywnym wysiłku. To doskonały sposób na regenerację i przywrócenie lekkości stopom.',
    },
    {
      title: 'Drenaż limfatyczny',
      duration: '45 minut',
      price: 160,
      description: 'Drenaż limfatyczny to delikatny zabieg polegający na wykonywaniu odpowiednio dobranych, rytmicznych ruchów, które wspomagają przepływ limfy. Pomaga zmniejszać obrzęki, uczucie ciężkości nóg oraz wspiera naturalne procesy usuwania nadmiaru płynów z tkanek. Zabieg wykonywany jest z uwzględnieniem indywidualnych potrzeb i wskazań zdrowotnych.',
    },
    {
      title: 'Masaż ujędrniający bańką chińską',
      duration: '50 minut',
      price: 170,
      description: 'Masaż bańką chińską to intensywny masaż podciśnieniowy, który pobudza mikrokrążenie i wspomaga poprawę elastyczności oraz jędrności skóry. Jest szczególnie popularny w pielęgnacji ud, pośladków, brzucha i innych obszarów wymagających ujędrnienia. Regularnie wykonywany może wspierać poprawę wyglądu skóry i zmniejszać widoczność cellulitu.',
    },
    {
      title: 'Masaż dla kobiet w ciąży',
      duration: '45 minut',
      price: 160,
      description: 'Masaż dla kobiet w ciąży to delikatny, relaksujący zabieg dostosowany do potrzeb przyszłej mamy. Pomaga zmniejszyć napięcie mięśniowe, odciążyć plecy, złagodzić uczucie ciężkości nóg i zapewnić chwilę odprężenia. Masaż wykonywany jest z zachowaniem szczególnych zasad bezpieczeństwa, w odpowiedniej pozycji i po uwzględnieniu przebiegu ciąży oraz ewentualnych przeciwwskazań.',
    },
    {
      title: 'Masaż twarzy',
      duration: '30 minut',
      price: 120,
      description: 'Masaż twarzy to specjalistyczny zabieg manualny, którego celem jest zmniejszenie napięcia mięśni, poprawa ruchomości tkanek oraz wspomaganie regeneracji i prawidłowego funkcjonowania struktur twarzy.',
    },
    {
      title: 'Terapia blizny',
      duration: '30 minut',
      price: 110,
      description: 'Terapia blizny to indywidualnie dobrana praca z tkanką bliznowatą, której celem jest poprawa jej elastyczności, przesuwalności i funkcjonowania. Odpowiednie techniki manualne pomagają zmniejszyć uczucie ciągnięcia, napięcia i dyskomfortu w okolicy blizny. Terapia może być stosowana między innymi po cesarskim cięciu, zabiegach chirurgicznych, urazach i innych uszkodzeniach skóry oraz tkanek.',
    },
    {
      title: 'Fizjoterapia',
      duration: '50 minut',
      price: 200,
      description: 'Fizjoterapia to kompleksowa forma terapii, której celem jest przywracanie sprawności, poprawa ruchomości oraz zmniejszanie dolegliwości bólowych. Obejmuje indywidualnie dobrane metody pracy, takie jak terapia manualna, ćwiczenia lecznicze i techniki wspomagające regenerację. Pomaga w powrocie do aktywności po urazach, operacjach oraz w przypadku przewlekłych dolegliwości układu ruchu.',
    },
  ],
  packages: [
    { title: 'Masaż leczniczy 30 min – pakiet 4+1', price: 440 },
    { title: 'Masaż leczniczy 55 min – pakiet 4+1', price: 720 },
    { title: 'Drenaż limfatyczny 45 min – pakiet 4+1', price: 640 },
    {
      title: 'Masaż terapeutyczny pleców 45 min – 3 zabiegi',
      price: 480,
      note: 'Cena pakietu do potwierdzenia.',
    },
    {
      title: 'Masaż ujędrniający bańką chińską 50 min – pakiet 4+1',
      price: 690,
      note: 'Cena pakietu do potwierdzenia.',
    },
  ],
  socialMediaUrl: '',
}

export function getBooksyBookingUrl(): string | undefined {
  const value = business.booksyBookingUrl.trim()
  if (!value) return undefined

  try {
    const url = new URL(value)
    const isBooksyDomain = url.hostname === 'booksy.com' || url.hostname.endsWith('.booksy.com')

    return url.protocol === 'https:' && isBooksyDomain ? url.toString() : undefined
  } catch {
    return undefined
  }
}
