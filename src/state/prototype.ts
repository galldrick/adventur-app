import type { PhotoName } from '../components/images'
import type { ExperienceId, TierId } from '../data/experiences'

export type DayType = 'daytime' | 'night' | 'teams' | 'surprise'
export type When = 'this-weekend' | 'next-weekend' | 'pick-dates'
export type MatchKind = 'daytime' | 'night' | 'competitive' | 'surprise'

export type Filters = {
  people: number
  /** Lowest and highest price per person, in pounds. */
  price: [number, number]
  type: DayType | 'any'
  when: When
}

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
  /** Empty until the tester types one. */
  email: string | null
  saved: ExperienceId[]
  filters: Filters
  match: { size: '4–6' | '7–15' | '16+'; budget: number; kinds: MatchKind[] }
  draft: {
    experience: ExperienceId
    date: string
    people: number
    tier: TierId
    guestOfHonour: boolean
    honourName: string
    pay: 'split' | 'full'
    /** The code that was applied, or empty. */
    promo: string
  }
  guest: { paid: boolean; updates: 'none' | 'account' | 'email' }
  game: {
    stage: 'waiting' | 'playing' | 'finished'
    lunchDone: boolean
    /** The photo waiting to be submitted. */
    proof?: string
    /** The photo submitted for the lunch challenge. */
    lunchPhoto?: string
    /** Photos added to the gallery afterwards. */
    uploads?: PhotoName[]
    /** The numbers of the photos given a heart. */
    liked?: number[]
  }
  /** What was changed on Edit profile. */
  profile?: { name?: string; phone?: string; photo?: string }
  /** Notification switches that were changed. */
  alerts?: Record<string, boolean>
}

export const startingFilters: Filters = {
  people: 12, price: [25, 80], type: 'any', when: 'this-weekend',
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
  email: null,
  saved: ['budget-vs-luxury', 'pub-golf', 'mystery-day'],
  filters: startingFilters,
  match: { size: '7–15', budget: 80, kinds: ['night', 'competitive'] },
  draft: {
    experience: 'budget-vs-luxury',
    date: '2027-03-13',
    people: 12,
    tier: 'premium',
    guestOfHonour: true,
    honourName: 'Jordan',
    pay: 'split',
    promo: '',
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
