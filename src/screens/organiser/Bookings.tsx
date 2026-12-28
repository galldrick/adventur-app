import { useNavigate, useSearchParams } from 'react-router-dom'
import { PastCard } from '../../components/AfterParts'
import { AnchorCard } from '../../components/AnchorCard'
import { Button } from '../../components/Button'
import { Collage, CollageItem } from '../../components/Collage'
import { EmptyBooking } from '../../components/EmptyBooking'
import { IconTile } from '../../components/IconTile'
import { PaidRing } from '../../components/PaymentCards'
import { PhotoCard } from '../../components/PhotoCard'
import { Pill } from '../../components/Pill'
import { Group, Heading, Screen, Section } from '../../components/Screen'
import { Tabs } from '../../components/Tabs'
import { booking, otherBookings } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { scores, teams } from '../../data/game'
import { groupPayments } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { GuestBefore } from '../guest/GuestBefore'

export function Bookings() {
  const { state } = usePrototype()
  const [params, setParams] = useSearchParams()
  const past = params.get('tab') === 'past'
  const over = state.game.stage === 'finished'
  if (state.role === 'guest' && state.guest.paid && !past && !over) return <GuestBefore />
  const hasBooking = state.role === 'organiser' && state.signedIn && state.bookingMade
  return (
    <Screen tab="Bookings">
      <h1 className="type-t2">Bookings</h1>
      <Tabs
        tabs={[{ id: 'upcoming', name: 'Upcoming' }, { id: 'past', name: 'Past' }]}
        active={past ? 'past' : 'upcoming'}
        onChange={(tab) => setParams(tab === 'past' ? { tab } : {})}
      />
      {past && state.signedIn ? <Past /> : hasBooking ? <Upcoming /> : <Empty />}
    </Screen>
  )
}

function Upcoming() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { count, of } = groupPayments(state)
  const { invited } = otherBookings
  return (
    <>
      {/* Once the game is over the day moves to Past */}
      {state.game.stage !== 'finished' && <PhotoCard
        photo="champ"
        height={300}
        title={experiences[booking.experience].name}
        sub={`${booking.dateShort} · ${booking.time} · ${booking.place}`}
        aside={<PaidRing paid={count} of={of} />}
        tag={<Pill variant="glass" icon="clock">In {booking.daysToGo} days</Pill>}
        cornerTag={<Pill variant="yellow">Organiser</Pill>}
        onOpen={() => navigate(`/booking/${booking.id}`)}
      />}
      <Section title="Invited by friends">
        <AnchorCard
          photo={invited.photo} title={invited.name} sub={invited.sub}
          aside={<Pill variant="mint" icon="check">Paid</Pill>}
        />
      </Section>
    </>
  )
}

function Past() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { archived } = otherBookings
  const { one, two } = scores.final
  return (
    <>
      {state.game.stage === 'finished' && (
        <PastCard
          photo="champ" title={experiences[booking.experience].name} when={booking.dateShort}
          note={`${teams.one.name} won ${one}–${two}`} onOpen={() => navigate(`/results/${booking.id}`)}
        />
      )}
      <PastCard archived photo={archived.photo} title={archived.name} when={archived.sub} note="Archived · photos deleted" />
    </>
  )
}

function Empty() {
  const navigate = useNavigate()
  return (
    <>
      <Collage height={260}>
        <CollageItem x={65} y={51} tilt={6}><EmptyBooking /></CollageItem>
        <CollageItem x={250} y={170}><IconTile icon="plus" size={56} tone="yellow" shape="round" /></CollageItem>
      </Collage>
      <Heading centre title="No days out yet" text="Book one, or open an invite from a friend." />
      <Group>
        <Button icon="compass" onClick={() => navigate('/explore')}>Explore days out</Button>
        <Button variant="soft" icon="ticket" onClick={() => navigate('/invite')}>I’ve got an invite</Button>
      </Group>
    </>
  )
}
