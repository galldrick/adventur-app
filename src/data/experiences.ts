import type { PhotoName } from '../components/images'
import type { DayType } from '../state/prototype'

export type ExperienceId = 'budget-vs-luxury' | 'pub-golf' | 'team-vs-team' | 'mystery-day'
export type TierId = 'standard' | 'premium'

export type Experience = {
  id: ExperienceId
  name: string
  /** Pounds per person, from the cheapest tier. */
  price: number
  length: string
  group?: string
  holes?: number
  /** The line under the name on cards and in lists. */
  sub: string
  /** TODO(decision): how matching works is undecided. These are the fixed Figma values. */
  match: number
  free: string
  types: DayType[]
  /** Mystery Day has no photo: an ink card with a yellow zap icon. */
  photo?: PhotoName
}

export const experiences: Record<ExperienceId, Experience> = {
  'budget-vs-luxury': {
    id: 'budget-vs-luxury', name: 'Budget vs Luxury', price: 90, length: '4–5 hours',
    group: '6–20 people', photo: 'champ',
    sub: 'Two teams, two budgets · 4–5 hrs', match: 98, free: 'Free Sat 13', types: ['night', 'teams'],
  },
  'pub-golf': {
    id: 'pub-golf', name: 'Pub Golf', price: 30, length: '3–4 hours', holes: 9, photo: 'chips',
    sub: '9 holes · 3–4 hrs', match: 98, free: 'Free Sat 13', types: ['night'],
  },
  'team-vs-team': {
    id: 'team-vs-team', name: 'Team vs Team', price: 40, length: '3–5 hours', photo: 'flash',
    sub: 'Teams · 3–5 hrs', match: 91, free: 'Free Sat 13', types: ['daytime', 'teams'],
  },
  'mystery-day': {
    id: 'mystery-day', name: 'Mystery Day', price: 70, length: '5 hours',
    sub: 'Surprise · 5 hrs', match: 84, free: 'Free Sun 14', types: ['surprise'],
  },
}

/** TODO(decision): rating and review count are placeholders until reviews exist. */
export const placeholderRating = { score: '4.8', reviews: 128 }

export const tiers: Record<TierId, { id: TierId; name: string; price: number; about: string; photo: PhotoName }> = {
  standard: { id: 'standard', name: 'Standard', price: 90, about: 'Challenges, live scoring, gallery', photo: 'run' },
  premium: { id: 'premium', name: 'Premium', price: 120, about: 'Everything, plus finale venue and drinks', photo: 'champ' },
}
