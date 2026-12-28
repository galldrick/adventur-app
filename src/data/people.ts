import type { PhotoName } from '../components/images'

export type PersonId =
  | 'alex' | 'jordan' | 'sam' | 'priya' | 'ben' | 'mia' | 'leo' | 'ana' | 'tom' | 'zoe' | 'kai' | 'eve'

export type Person = { id: PersonId; first: string; name: string; photo: PhotoName; email?: string }

/** Avatars reuse the four photos, in the order Figma shows them. */
export const people: Record<PersonId, Person> = {
  alex: { id: 'alex', first: 'Alex', name: 'Alex Morgan', photo: 'chips', email: 'alex@example.com' },
  jordan: { id: 'jordan', first: 'Jordan', name: 'Jordan', photo: 'champ' },
  priya: { id: 'priya', first: 'Priya', name: 'Priya Shah', photo: 'champ', email: 'priya@example.com' },
  ben: { id: 'ben', first: 'Ben', name: 'Ben Carter', photo: 'run', email: 'ben@example.com' },
  mia: { id: 'mia', first: 'Mia', name: 'Mia Lewis', photo: 'chips' },
  sam: { id: 'sam', first: 'Sam', name: 'Sam Ortiz', photo: 'flash', email: 'sam@example.com' },
  leo: { id: 'leo', first: 'Leo', name: 'Leo', photo: 'champ' },
  ana: { id: 'ana', first: 'Ana', name: 'Ana', photo: 'run' },
  tom: { id: 'tom', first: 'Tom', name: 'Tom', photo: 'chips' },
  zoe: { id: 'zoe', first: 'Zoe', name: 'Zoe', photo: 'flash' },
  kai: { id: 'kai', first: 'Kai', name: 'Kai', photo: 'flash' },
  eve: { id: 'eve', first: 'Eve', name: 'Eve', photo: 'run' },
}

/** Alex plus the 10 paying friends. Jordan is the 12th person and goes free. */
export const payers: PersonId[] = [
  'alex', 'priya', 'ben', 'mia', 'sam', 'leo', 'ana', 'tom', 'zoe', 'kai', 'eve',
]
