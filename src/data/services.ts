import type { BookingTopic } from './site'

export type ServiceGroup = 'Vedlikehold' | 'Reparasjon' | 'Tilbehør og pleie'

export const serviceGroups: { name: ServiceGroup; note: string }[] = [
  { name: 'Vedlikehold', note: 'Det bilen trenger jevnlig' },
  { name: 'Reparasjon', note: 'Når noe er galt' },
  { name: 'Tilbehør og pleie', note: 'Det lille ekstra' },
]

export interface Service {
  title: string
  short: string
  /** Lowercase noun used in the "Bestill …" button. */
  bookLabel: string
  topic: BookingTopic
  group: ServiceGroup
  time: string
  description: string
  includes: string[]
  why: string
}

export const services: Service[] = [
  {
    title: 'Service',
    short: 'Etter fabrikkens program',
    bookLabel: 'service',
    topic: 'Service',
    group: 'Vedlikehold',
    time: '2–4 timer',
    description:
      'Vi følger produsentens serviceprogram for din bil, enten den går på strøm, bensin eller diesel. Alt føres i den digitale serviceboken.',
    includes: [
      'Olje og filtre (bensin, diesel, hybrid)',
      'Batteri- og ladetest (elbil, hybrid)',
      'Bremser og bremsevæske',
      'Kupéfilter og væsker',
      'Programvareoppdatering',
    ],
    why: 'Service etter programmet holder nybilgarantien gyldig. Små feil blir funnet før de blir dyre, og bilen beholder verdien bedre ved salg.',
  },
  {
    title: 'EU-kontroll (PKK)',
    short: 'Godkjent av Statens vegvesen',
    bookLabel: 'EU-kontroll',
    topic: 'EU-kontroll',
    group: 'Vedlikehold',
    time: 'ca. 1 time',
    description:
      'Vi er godkjent kontrollorgan og gjør hele kontrollen her. Finner vi feil, får du pris med en gang og kan få det rettet mens bilen står inne.',
    includes: [
      'Bremser og styring',
      'Lys og signal',
      'Hjuloppheng og understell',
      'Utslipp og eksos',
      'Melding direkte til Vegvesenet',
    ],
    why: 'EU-kontroll er lovpålagt hvert andre år. Uten godkjent kontroll kan bilen bli avskiltet.',
  },
  {
    title: 'Reparasjon',
    short: 'Motor, girkasse, bremser',
    bookLabel: 'reparasjon',
    topic: 'Reparasjon',
    group: 'Reparasjon',
    time: 'Etter avtale',
    description:
      'Reparasjoner på de fleste bilmerker. Du får pris før vi starter, og vi ringer deg før vi gjør noe ekstra.',
    includes: [
      'Motor og girkasse',
      'Clutch og drivverk',
      'Bremser og eksos',
      'Understell og støtdempere',
      'Elektriske feil',
    ],
    why: 'En feil som får utvikle seg blir nesten alltid dyrere. Ett års garanti på deler og arbeid gir deg trygghet etterpå.',
  },
  {
    title: 'Feilsøking',
    short: 'Varsellampe på?',
    bookLabel: 'feilsøking',
    topic: 'Feilsøking',
    group: 'Reparasjon',
    time: '1–2 timer',
    description:
      'Vi kobler oss til bilens datasystem, leser feilkoder og tester sensorer for å finne den faktiske årsaken.',
    includes: [
      'Avlesning av feilkoder',
      'Test av sensorer og elektronikk',
      'Prøvekjøring',
      'Forklaring og pristilbud',
    ],
    why: 'En varsellampe kan bety alt fra en løs sensor til en alvorlig motorfeil. Riktig diagnose betyr at du bare betaler for det som må gjøres.',
  },
  {
    title: 'Klimaanlegg',
    short: 'Service og påfylling',
    bookLabel: 'klimaservice',
    topic: 'Klimaanlegg',
    group: 'Vedlikehold',
    time: 'ca. 1 time',
    description: 'Vi tømmer anlegget, tester for lekkasjer og fyller nytt kjølemiddel og olje.',
    includes: ['Lekkasjetest', 'Nytt kjølemiddel', 'Bytte av kupéfilter', 'Rens av fordamper ved behov'],
    why: 'Anlegget mister kjølemiddel over tid. Et godt klimaanlegg holder rutene fri for dugg om vinteren, og det handler om sikt.',
  },
  {
    title: '4-hjulskontroll',
    short: 'Hjulstilling med laser',
    bookLabel: '4-hjulskontroll',
    topic: '4-hjulskontroll',
    group: 'Reparasjon',
    time: 'ca. 1 time',
    description: 'Vi måler og justerer hjulstillingen slik at hjulene står etter fabrikkens verdier.',
    includes: ['Måling av alle fire hjul', 'Justering av spissing og camber', 'Utskrift før og etter'],
    why: 'Feil hjulstilling sliter dekkene ujevnt og får bilen til å trekke. Anbefales etter dekkskift eller kantsteinsmell.',
  },
  {
    title: 'Dekk og dekkhotell',
    short: 'Hjulskift og lagring',
    bookLabel: 'dekkskift',
    topic: 'Dekk',
    group: 'Vedlikehold',
    time: '30 min',
    description:
      'Hjulskift, nye dekk og avbalansering. Dekkene dine kan oppbevares hos oss mellom sesongene.',
    includes: [
      'Hjulskift og avbalansering',
      'Kontroll av mønsterdybde',
      'Nye dekk på bestilling',
      'Vask og lagring',
    ],
    why: 'Dekkene er bilens eneste kontakt med veien. Riktige dekk og nok mønster gir kortere bremselengde på vinterføre.',
  },
  {
    title: 'Montering av utstyr',
    short: 'Hengerfeste, lys, lader',
    bookLabel: 'montering',
    topic: 'Montering',
    group: 'Tilbehør og pleie',
    time: 'Etter avtale',
    description: 'Tilbehør monteres etter produsentens anvisning, også på elbil.',
    includes: ['Hengerfeste', 'Takstativ', 'Ekstralys', 'Ladeutstyr'],
    why: 'Feil montering kan påvirke bilens elektronikk og garanti. Riktig montert fungerer utstyret trygt i mange år.',
  },
  {
    title: 'Bilpleie og kupérens',
    short: 'Vask, polering, interiør',
    bookLabel: 'bilpleie',
    topic: 'Bilpleie',
    group: 'Tilbehør og pleie',
    time: '2–3 timer',
    description:
      'Utvendig vask og polering, og grundig rens av seter, tepper og flater inne.',
    includes: [
      'Utvendig vask',
      'Polering og lakkbeskyttelse',
      'Rens av seter og tepper',
      'Rens av vinduer innvendig',
    ],
    why: 'Ren lakk tåler vinter og veisalt bedre, og et rent interiør gir høyere pris ved salg.',
  },
]
