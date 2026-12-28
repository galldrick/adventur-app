import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { InkLink, TopicTile } from '../../components/ProfileParts'
import { Group, Heading, Screen } from '../../components/Screen'
import { QuietSearch } from '../../components/SearchBar'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { usePrototype } from '../../state/PrototypeProvider'

// TODO(decision): the help pages, the search and how support works (chat or email?) aren't designed
const nowhere = () => {}

export function Help() {
  const { state } = usePrototype()
  const goBack = useGoBack('/profile')
  const hasBooking = state.role === 'organiser' ? state.signedIn && state.bookingMade : state.guest.paid
  return (
    <Screen>
      <TopNav title="Help" onLeft={goBack} />
      <Heading title="How can we help?" />
      <QuietSearch placeholder="Search help" />
      {hasBooking && (
        <InkLink
          photo="champ" size={56} title={`Help with ${experiences[booking.experience].name}`}
          sub={`${booking.dateShort} · your booking`} onClick={nowhere}
        />
      )}
      <Group>
        <CardRow>
          <TopicTile icon="pound" title="Payments and refunds" onClick={nowhere} />
          <TopicTile icon="users" title="Inviting your group" onClick={nowhere} />
        </CardRow>
        <CardRow>
          <TopicTile icon="zap" title="On the day" onClick={nowhere} />
          <TopicTile icon="camera" title="Photos and gallery" onClick={nowhere} />
        </CardRow>
      </Group>
      <Group><Button variant="soft" icon="info" onClick={nowhere}>Chat with us</Button></Group>
    </Screen>
  )
}
