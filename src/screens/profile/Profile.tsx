import { Navigate, useNavigate } from 'react-router-dom'
import { CardRow } from '../../components/CardRow'
import { GroupedList } from '../../components/GroupedList'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { InkLink, NamedPhoto, ProfileTop } from '../../components/ProfileParts'
import { Screen, Section } from '../../components/Screen'
import { StatTile } from '../../components/StatTile'
import { TextButton } from '../../components/Tiles'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { usePrototype } from '../../state/PrototypeProvider'
import { useProfile } from '../../state/useProfile'

/** TODO(decision): the three numbers are placeholders. Account settings has no link in Figma yet. */
export function Profile() {
  const { state } = usePrototype()
  const { name, photo } = useProfile()
  const navigate = useNavigate()
  // TODO(decision): Profile when signed out isn't designed, so it asks you to sign in
  if (!state.signedIn) return <Navigate to="/sign-in" replace state={{ next: '/profile' }} />
  const organiser = state.role === 'organiser'
  const comingUp = state.game.stage !== 'finished' && (organiser ? state.bookingMade : state.guest.paid)
  return (
    <Screen tab="Profile">
      <ProfileTop
        photo={photo} name={name} sub={organiser ? 'Organiser of 2 days out' : undefined}
        onOpen={() => navigate('/profile/edit')}
      />
      <CardRow>
        <StatTile big value={2} caption="days out" tone="butter" />
        <StatTile big value={24} caption="friends joined" />
        <StatTile big value={38} caption="photos" />
      </CardRow>
      {comingUp && (
        <InkLink
          photo="champ" size={64} overline="Coming up" title={experiences[booking.experience].name}
          accent={`In ${booking.daysToGo} days`} onClick={() => navigate(`/booking/${booking.id}`)}
        />
      )}
      <Section
        title="Your days out"
        aside={<TextButton quiet onClick={() => navigate('/bookings?tab=past')}>See all</TextButton>}
      >
        <CardRow>
          <NamedPhoto photo="run" name={experiences['pub-golf'].name} />
          <NamedPhoto photo="flash" name={experiences['team-vs-team'].name} />
        </CardRow>
      </Section>
      <GroupedList wide>
        <ListRow leading={<IconTile icon="pound" size={32} />} title="Payment methods" arrow="small" onClick={() => navigate('/profile/payment')} />
        <ListRow leading={<IconTile icon="bell" size={32} />} title="Notifications" arrow="small" onClick={() => navigate('/profile/notifications')} />
        <ListRow leading={<IconTile icon="info" size={32} />} title="Help and support" arrow="small" onClick={() => navigate('/help')} />
      </GroupedList>
    </Screen>
  )
}
