import type { PhotoName } from '../components/images'
import type { PersonId } from './people'

export const booking = {
  id: 'budget-vs-luxury-13-mar',
  experience: 'budget-vs-luxury',
  date: '2027-03-13',
  dateShort: 'Sat 13 Mar',
  dateLong: 'Saturday 13 March',
  time: '12:00',
  place: 'Central London',
  inviteCode: 'K7Q 4MX',
  invitePath: 'K7Q4MX',
  inviteLink: 'adventur.app/j/K7Q4MX',
  daysToGo: 12,
} as const

/** TODO(decision): the deadline and when unpaid shares are charged are placeholders. */
export const deadline = { short: 'Tue 9 Mar', time: '23:59', chargedOn: 'Wed 10 Mar' } as const

/** TODO(decision): does a code cut only the organiser's share, or the whole group's? */
export const promo = { code: 'BDAY-GIFT-50', amount: 50 } as const

/**
 * The screens are snapshots from different days, so who has paid isn't one shared story:
 * the organiser sees Mia pay ninth; a guest sees themselves (Sam) pay ninth.
 */
export const unpaid: { atEight: PersonId[]; nearDeadline: PersonId[] } = {
  atEight: ['ben', 'mia', 'sam'],
  nearDeadline: ['ben', 'sam'],
}

/** The friends shown to a guest. Everyone else is a number. */
export const guestPhotos: PhotoName[] = ['run', 'flash', 'champ']

export const otherBookings = {
  invited: { name: 'Pub Golf', sub: 'Priya’s booking · Sat 3 Apr', photo: 'chips' },
  /** 3 April 2026 was a Friday. Kept as drawn in Figma. */
  archived: { name: 'Pub Golf', sub: 'Sat 3 Apr 2026', photo: 'chips' },
} as const
