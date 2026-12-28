import { photoUrl, type PhotoName } from '../components/images'
import type { PrototypeState } from '../state/prototype'
import { me } from '../state/derived'
import { challenges, stats, teams, type Challenge } from './game'
import { payers, people, type PersonId } from './people'

export type GalleryPhoto = {
  /** Its place in the viewer, e.g. 12 of 38. */
  number: number
  photo: string
  by: string
  /** The photographer's face. */
  face: PhotoName
  team: 1 | 2
  challenge?: { name: string; points: number }
}

export type GalleryFilter = 'all' | 'team-1' | 'team-2' | 'challenges'

/** The six photos drawn in Figma, left then right. The rest of the 38 repeat them. */
const pattern: PhotoName[] = ['champ', 'chips', 'run', 'flash', 'flash', 'champ']

const [toast, outfit, lunch, selfie] = challenges
/** Which places in the grid are challenge photos, and who took them. */
const tagged: Record<number, { by: PersonId; challenge: Challenge }> = {
  2: { by: 'priya', challenge: outfit },
  7: { by: 'ben', challenge: lunch },
  11: { by: 'mia', challenge: toast },
  16: { by: 'zoe', challenge: selfie },
}

const teamOf = (id: PersonId) => (teams.two.members.includes(id) ? 2 : 1)

/** Everyone's photos, with the tester's own additions first. */
export function galleryPhotos(state: PrototypeState): GalleryPhoto[] {
  const you = me(state)
  const added = (state.game.uploads ?? []).map((photo, i): GalleryPhoto => ({
    number: stats.photos + i + 1, photo: photoUrl(photo), by: you.first, face: you.photo, team: teamOf(you.id),
  }))
  const group = Array.from({ length: stats.photos }, (_, i): GalleryPhoto => {
    const tag = tagged[i]
    const by = tag?.by ?? payers[i % payers.length]
    const photo = photoUrl(tag?.challenge.photo ?? pattern[i % pattern.length])
    return {
      // Figma calls the third photo "12 of 38", so the others are numbered around it
      number: i === 2 ? 12 : i < 2 ? i + 1 : i <= 11 ? i : i + 1,
      photo: tag?.challenge === lunch ? state.game.lunchPhoto ?? photo : photo,
      by: people[by].first,
      // Priya has a different photo here in Figma
      face: by === 'priya' ? 'chips' : people[by].photo,
      team: teamOf(by),
      challenge: tag && { name: tag.challenge.short ?? tag.challenge.name, points: tag.challenge.points },
    }
  })
  return [...added, ...group]
}

export function filterPhotos(photos: GalleryPhoto[], filter: GalleryFilter) {
  if (filter === 'all') return photos
  if (filter === 'challenges') return photos.filter((p) => p.challenge)
  return photos.filter((p) => p.team === (filter === 'team-1' ? 1 : 2))
}
