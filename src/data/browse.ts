import type { Filters, When } from '../state/prototype'
import { experiences, type Experience } from './experiences'

/** TODO(decision): all review content is a placeholder until there are real reviews. */
export const reviews = {
  shares: [74, 11, 4, 3, 3],
  tags: ['Hilarious · 42', 'Well run · 31', 'Great for birthdays · 27'],
  featured: {
    photo: 'flash', name: 'Priya, 30th birthday', about: 'Group of 14 · Feb',
    text: '“The budget team won. Nobody saw that coming.”',
  },
  all: [
    {
      photo: 'champ', name: 'Tom, stag do', about: 'Group of 18 · Jan',
      text: '“Best £90 we’ve spent. The app did all the organising.”',
    },
    {
      photo: 'run', name: 'Ana, team day', about: 'Group of 10 · Dec',
      text: '“Splitting the payment saved so many awkward messages.”',
    },
  ],
} as const

export const whens: { id: When; name: string; dates: string }[] = [
  { id: 'this-weekend', name: 'This weekend', dates: '13–14 Mar' },
  { id: 'next-weekend', name: 'Next weekend', dates: '20–21 Mar' },
  { id: 'pick-dates', name: 'Pick dates', dates: 'Any' },
]

/** Group sizes are only known for Budget vs Luxury. */
const fits = ({ id }: Experience, people: number) =>
  id !== 'budget-vs-luxury' || (people >= 6 && people <= 20)

export function findDays({ people, price: [low, high], type }: Filters) {
  return Object.values(experiences)
    .filter((e) => e.price >= low && e.price <= high)
    .filter((e) => type === 'any' || e.types.includes(type))
    .filter((e) => fits(e, people))
    .sort((a, b) => b.match - a.match || a.price - b.price)
}

export const daysOut = (count: number) => `${count} ${count === 1 ? 'day' : 'days'} out`
