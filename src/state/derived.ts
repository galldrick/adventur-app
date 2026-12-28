import { promo } from '../data/booking'
import { experiences, tiers } from '../data/experiences'
import { scores } from '../data/game'
import { people } from '../data/people'
import type { ExperienceId } from '../data/experiences'
import type { PrototypeState } from './prototype'

export const pounds = (amount: number) => `£${amount.toLocaleString('en-GB')}`

/** Only Budget vs Luxury has tiers so far. */
export const hasTiers = (id: ExperienceId) => id === 'budget-vs-luxury'

/** What the booking being made costs. Whoever it's for goes free. */
export function draftCosts({ draft }: PrototypeState) {
  const share = hasTiers(draft.experience) ? tiers[draft.tier].price : experiences[draft.experience].price
  const payers = draft.people - (draft.guestOfHonour ? 1 : 0)
  const total = share * payers
  // TODO(decision): the code only comes off the organiser's own payment for now
  const beforeCode = draft.pay === 'split' ? share : total
  const today = Math.max(0, beforeCode - (draft.promo ? promo.amount : 0))
  return { share, payers, total, beforeCode, today }
}

/** Who the booked day is for, if anyone, and whether it's a secret. */
export function bookedHonour({ draft, surprise }: PrototypeState) {
  const name = draft.guestOfHonour ? draft.honourName.trim() : ''
  return name ? { name, surprise } : undefined
}

/** Group payments on the example booking: 11 people pay £120 each. */
export function groupPayments(state: PrototypeState) {
  if (state.role === 'guest') return guestPayments(state)
  return paymentsAt(state.paid)
}

/** What a guest sees: 8 paid before them, and they are the ninth. */
export function guestPayments({ paid, guest }: PrototypeState) {
  return paymentsAt(guest.paid ? Math.max(9, paid) : 8)
}

function paymentsAt(count: number) {
  const share = tiers.premium.price
  const of = 11
  return { count, of, collected: count * share, total: of * share }
}

/** Who is holding the phone when they sign up: guests are Sam, everyone else Alex. */
export const me = ({ role }: PrototypeState) => (role === 'guest' ? people.sam : people.alex)
export const emailOf = (state: PrototypeState) => state.email ?? me(state).email ?? ''

/** Which challenge Team 1 is on, counting from 0. Only the third and fourth can be played. */
export const currentChallenge = ({ game }: PrototypeState) => (game.lunchDone ? 3 : 2)

export function currentScores({ game }: PrototypeState) {
  if (game.stage === 'finished') return scores.final
  return game.lunchDone ? scores.after : scores.before
}
