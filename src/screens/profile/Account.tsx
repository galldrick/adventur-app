import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { GroupedList } from '../../components/GroupedList'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { DeleteAccount, VersionLine } from '../../components/ProfileParts'
import { Group, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { usePrototype } from '../../state/PrototypeProvider'

export function Account() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack('/profile')
  // TODO(decision): not being able to delete while organising is a suggestion
  const organising = state.role === 'organiser' && state.bookingMade && state.game.stage !== 'finished'
  const signOut = () => {
    update({ signedIn: false })
    navigate('/welcome')
  }
  return (
    <Screen>
      <TopNav title="Account" onLeft={goBack} />
      <GroupedList title="Privacy">
        <ListRow
          leading={<IconTile icon="heart" size={32} />} title="Saved days out" sub={`${state.saved.length} saved`}
          arrow="small" onClick={() => navigate('/saved')}
        />
        <ListRow
          leading={<IconTile icon="camera" size={32} />} title="Your photos" sub="In 1 gallery, deleted after 90 days"
          arrow="small" onClick={() => navigate(`/gallery/${booking.id}`)}
        />
      </GroupedList>
      <GroupedList title="Legal">
        {/* TODO(decision): the legal pages aren't written */}
        <ListRow title="Terms" arrow="small" onClick={() => {}} />
        <ListRow title="Privacy Policy" arrow="small" onClick={() => {}} />
      </GroupedList>
      <Group><Button variant="soft" onClick={signOut}>Sign out</Button></Group>
      {/* TODO(decision): deleting an account isn't designed, so it does nothing even when it's allowed */}
      <DeleteAccount
        blocked={organising} onDelete={() => {}}
        text={organising ? 'You can’t delete while you organise an upcoming day.' : undefined}
      />
      <VersionLine>Adventur 1.0 (1)</VersionLine>
    </Screen>
  )
}
