import { describeDate } from '../data/dates'
import { experiences, tiers } from '../data/experiences'
import { draftCosts, hasTiers } from './derived'
import type { PrototypeState } from './prototype'
import { usePrototype } from './PrototypeProvider'

/** The booking being made: its facts, its costs, and how to change it. */
export function useDraft() {
  const { state, update } = usePrototype()
  const { draft } = state
  const day = experiences[draft.experience]
  const tier = hasTiers(day.id) ? tiers[draft.tier] : undefined
  const date = describeDate(draft.date)
  const costs = draftCosts(state)
  return {
    draft, day, tier, date,
    ...costs,
    friends: costs.payers - 1,
    honour: draft.guestOfHonour ? draft.honourName.trim() : undefined,
    summary: [date.short, tier?.name, `${draft.people} people`].filter(Boolean).join(' · '),
    change: (part: Partial<PrototypeState['draft']>) => update({ draft: { ...draft, ...part } }),
  }
}
