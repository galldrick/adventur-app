import { promo } from '../data/booking'
import { tiers } from '../data/experiences'
import { scores } from '../data/game'
import type { PrototypeState } from './prototype'

export const pounds = (amount: number) => `£${amount.toLocaleString('en-GB')}`

/** What the booking being made costs. Whoever it's for goes free. */
export function draftCosts({ draft }: PrototypeState) {
  const share = tiers[draft.tier].price
  const payers = draft.people - (draft.guestOfHonour ? 1 : 0)
  const total = share * payers
  // TODO(decision): the code only comes off the organiser's own payment for now
  const today = (draft.pay === 'split' ? share : total) - (draft.promo ? promo.amount : 0)
  return { share, payers, total, today }
}

/** Group payments on the example booking: 11 people pay £120 each. */
export function groupPayments({ paid, role, guest }: PrototypeState) {
  const share = tiers.premium.price
  const of = 11
  const count = role === 'guest' && guest.paid && paid === 8 ? 9 : paid
  return { count, of, collected: count * share, total: of * share }
}

export function currentScores({ game }: PrototypeState) {
  if (game.stage === 'finished') return scores.final
  return game.lunchDone ? scores.after : scores.before
}
