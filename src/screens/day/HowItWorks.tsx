import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AvatarStack } from '../../components/Avatar'
import type { PhotoName } from '../../components/images'
import { FacesLine, PhotoBackdrop, Story } from '../../components/PhotoStage'
import { Screen } from '../../components/Screen'
import { teams } from '../../data/game'
import { people } from '../../data/people'
import { usePrototype } from '../../state/PrototypeProvider'

type Page = { photo: PhotoName; title: string; text: string; phone?: boolean }

const pages: Page[] = [
  {
    photo: 'run', phone: true,
    title: 'One phone per team runs the game',
    text: 'It shows each challenge. When you’ve done it, snap a photo and submit. Anyone on the team can sign in to follow.',
  },
  // TODO(decision): cards 2 and 3 aren't designed. These reuse lines from the invite and experience pages.
  {
    photo: 'chips',
    title: 'Same challenges, different budgets',
    text: 'One team gets £20, the other gets the good stuff.',
  },
  {
    photo: 'champ',
    title: 'Scores and a winner',
    text: 'At the end, scores lock and everyone sees the results.',
  },
]

export function HowItWorks() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const [at, setAt] = useState(0)
  const { photo, title, text, phone } = pages[at]

  const play = () => {
    update({ game: { ...state.game, stage: 'playing' } })
    navigate('/game')
  }

  return (
    <Screen surface="ink" backdrop={<PhotoBackdrop photo={photo} dim="strong" />}>
      <Story
        page={at + 1} pages={pages.length} title={title} text={text}
        onNext={() => (at + 1 < pages.length ? setAt(at + 1) : play())}
        onClose={play}
      >
        {phone && (
          <FacesLine faces={<AvatarStack photos={['champ', 'run', 'chips']} size={28} ring="ink" />}>
            {`${teams.one.name}’s phone: ${people.priya.first}`}
          </FacesLine>
        )}
      </Story>
    </Screen>
  )
}
