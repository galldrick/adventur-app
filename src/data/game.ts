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

export type Challenge = { id: string; name: string; points: number }

/** Six named examples; there are eight in the game. */
export const challenges: Challenge[] = [
  { id: 'toast', name: 'Rooftop toast', points: 80 },
  { id: 'outfit', name: 'Charity shop outfit', points: 60 },
  { id: 'lunch', name: 'Lunch for six for under £15', points: 50 },
  { id: 'selfie', name: 'Street performer selfie', points: 40 },
  { id: 'view', name: 'Find a free view', points: 40 },
  { id: 'high-five', name: 'Strangers’ high five', points: 30 },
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
