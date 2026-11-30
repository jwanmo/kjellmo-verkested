export const contact = {
  phone: '38 04 45 15',
  phoneHref: 'tel:38044515',
  email: 'post@kjellemobil.no',
  street: 'Skibåsen 20J',
  postal: '4636 Kristiansand S',
  area: 'Sørlandsparken',
  mapsHref: 'https://maps.google.com/?q=Skib%C3%A5sen%2020J%2C%204636%20Kristiansand',
  facebook: 'https://www.facebook.com/kjellemo/',
  hours: 'Man–fre 08:00–16:00',
  orgNr: '989 261 762',
}

export const perks = [
  'Fabrikkgarantien beholdes',
  'Gratis lånebil',
  'Veihjelp i 12 måneder',
  '1 års garanti på deler og arbeid',
]

/** Chip labels in the booking form, in the same order as `services`. */
export const bookingTopics = [
  'Service',
  'EU-kontroll',
  'Reparasjon',
  'Feilsøking',
  'Klimaanlegg',
  '4-hjulskontroll',
  'Dekk',
  'Montering',
  'Bilpleie',
] as const

export type BookingTopic = (typeof bookingTopics)[number]
