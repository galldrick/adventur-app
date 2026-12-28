import { useNavigate } from 'react-router-dom'
import { AvatarStack } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { Collage, CollageItem, CollagePhoto } from '../../components/Collage'
import { CardGrid, SavedCard } from '../../components/ExperienceCards'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Group, Heading, Screen } from '../../components/Screen'
import { daysOut } from '../../data/browse'
import { experiences } from '../../data/experiences'
import { pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSaved } from '../../state/useSaved'
import './Browse.css'

export function Saved() {
  return usePrototype().state.signedIn ? <Shortlist /> : <SignedOut />
}

function Shortlist() {
  const { saved } = usePrototype().state
  const { toggle } = useSaved()
  const navigate = useNavigate()
  return (
    <Screen tab="Saved">
      <header className="saved-header">
        <h1 className="type-t2">Saved</h1>
        <span className="quiet type-label">{daysOut(saved.length)}</span>
      </header>
      <ListRow
        surface="butter"
        roomy
        title="Can’t decide?"
        sub="Send your shortlist to the group to vote"
        trailing={<AvatarStack photos={['run', 'chips', 'flash']} size={28} />}
        onClick={() => {
          // TODO(decision): group voting on the shortlist isn't confirmed, so this goes nowhere yet
        }}
      />
      <CardGrid>
        {saved.map((id) => {
          const day = experiences[id]
          return (
            <SavedCard
              key={id}
              photo={day.photo}
              title={day.name}
              price={pounds(day.price)}
              saved
              onSave={() => toggle(id)}
              onOpen={() => navigate(`/experience/${id}`)}
            />
          )
        })}
        <button type="button" className="find-more" onClick={() => navigate('/explore')}>
          <IconTile icon="plus" shape="control" />
          <span className="type-label">Find more</span>
        </button>
      </CardGrid>
    </Screen>
  )
}

function SignedOut() {
  const navigate = useNavigate()
  const go = (path: string) => navigate(path, { state: { next: '/saved' } })
  return (
    <Screen tab="Saved">
      <h1 className="type-t2">Saved</h1>
      <Collage height={240}>
        <CollagePhoto photo="run" width={120} height={150} x={6.1} y={39.3} tilt={10} />
        <CollagePhoto photo="chips" width={120} height={150} x={95.1} y={15.6} tilt={-4} />
        <CollagePhoto photo="champ" width={120} height={150} x={157.4} y={42} tilt={2} />
        <CollageItem x={250} y={170}>
          <IconTile icon="heart" size={56} tone="yellow" shape="round" filled="solid" />
        </CollageItem>
      </Collage>
      <Heading
        centre
        title="Keep a shortlist"
        text="Sign in to save days out and share them with your group."
      />
      <Group>
        <Button onClick={() => go('/sign-in')}>Sign in</Button>
        <Button variant="soft" onClick={() => go('/create-account')}>Create account</Button>
      </Group>
    </Screen>
  )
}
