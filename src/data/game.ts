import type { PhotoName } from '../components/images'
import type { PersonId } from './people'

/** Priya runs Team 1’s phone, Ben asks to take over, and Sam joins Team 2 late. */
export const teams = {
  one: {
    name: 'Team 1', nickname: 'Budget team', pattern: 'solid', budget: 20,
    members: ['jordan', 'ben', 'alex', 'zoe', 'priya', 'ana'] as PersonId[],
  },
  two: {
    name: 'Team 2', nickname: 'Luxury team', pattern: 'stripes',
    members: ['sam', 'mia', 'eve', 'leo', 'kai', 'tom'] as PersonId[],
  },
} as const

export type Challenge = {
  id: string; name: string; points: number; photo: PhotoName
  /** The name where there isn't much room. */
  short?: string
  /** What the photo has to show. */
  proof?: string
}

/** Six named examples; there are eight in the game. */
export const challenges: Challenge[] = [
  { id: 'toast', name: 'Rooftop toast', points: 80, photo: 'champ' },
  { id: 'outfit', name: 'Charity shop outfit', points: 60, photo: 'run' },
  {
    id: 'lunch', name: 'Lunch for six for under £15', points: 50, photo: 'chips',
    short: 'Lunch for six', proof: 'Photo of the whole team with the receipt.',
  },
  { id: 'selfie', name: 'Street performer selfie', points: 40, photo: 'flash' },
  { id: 'view', name: 'Find a free view', points: 40, photo: 'champ' },
  { id: 'high-five', name: 'Strangers’ high five', points: 30, photo: 'run' },
]
export const challengeCount = 8

/** Fixed scores from Figma. They don't add up from the challenge points. */
export const scores = {
  before: { one: 340, two: 290 },
  after: { one: 390, two: 290 },
  final: { one: 620, two: 540 },
} as const

export const stats = {
  challengesDone: '15/16', budgetSpent: '£38', luxurySpent: '£410', played: '4h 12m', photos: 38,
  photosKeptUntil: '11 June',
} as const
