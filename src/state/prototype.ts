import type { ExperienceId, TierId } from '../data/experiences'

export type Role = 'organiser' | 'guest' | 'honour' | 'late' | 'spectator'

/** Everything the prototype remembers between screens and visits. */
export type PrototypeState = {
  // Set by the facilitator in the prototype menu
  role: Role
  signedIn: boolean
  surprise: boolean
  paid: 8 | 11
  gameDay: boolean
  bookingMade: boolean
  paymentFails: boolean

  // Set by the tester as they go
  saved: ExperienceId[]
  draft: {
    date: string
    people: number
    tier: TierId
    guestOfHonour: boolean
    honourName: string
    pay: 'split' | 'full'
    promo: boolean
  }
  guest: { paid: boolean; updates: 'none' | 'account' | 'email' }
  game: { stage: 'waiting' | 'playing' | 'finished'; lunchDone: boolean }
}

/** The starting point: what Figma shows for Alex, 12 days before the day. */
export const initialState: PrototypeState = {
  role: 'organiser',
  signedIn: true,
  surprise: true,
  paid: 8,
  gameDay: false,
  bookingMade: true,
  paymentFails: false,
  saved: ['budget-vs-luxury', 'pub-golf', 'mystery-day'],
  draft: {
    date: '2027-03-13',
    people: 12,
    tier: 'premium',
    guestOfHonour: true,
    honourName: 'Jordan',
    pay: 'split',
    promo: false,
  },
  guest: { paid: false, updates: 'none' },
  game: { stage: 'waiting', lunchDone: false },
}

export const roles: { id: Role; name: string; about: string }[] = [
  { id: 'organiser', name: 'Organiser', about: 'Alex, who booked the day' },
  { id: 'guest', name: 'Guest', about: 'Sam, invited by Alex' },
  { id: 'honour', name: 'Guest of honour', about: 'Jordan, goes free' },
  { id: 'late', name: 'Late joiner', about: 'Arrives after the game starts' },
  { id: 'spectator', name: 'Spectator', about: 'Watches the scores only' },
]
