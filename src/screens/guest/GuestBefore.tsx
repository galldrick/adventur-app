import { useNavigate } from 'react-router-dom'
import { CountdownCard } from '../../components/GuestCards'
import { PhotoHeader } from '../../components/PhotoHeader'
import { Screen, Section } from '../../components/Screen'
import { Timeline } from '../../components/Timeline'
import { booking } from '../../data/booking'
import { experiences, tiers } from '../../data/experiences'
import { people } from '../../data/people'
import { guestPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Bookings, for a guest who has paid. */
export function GuestBefore() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { count, of } = guestPayments(state)
  return (
    <Screen
      tab="Bookings"
      hero={
        <PhotoHeader flat photo="champ" height={480}>
          <CountdownCard
            days={booking.daysToGo}
            text={`${experiences[booking.experience].name} · ${booking.dateShort} · ${booking.time}`}
            photos={['run', 'chips', 'flash']} more={8} people={`${people.alex.first} and 10 others`}
            onOpen={() => navigate(`/booking/${booking.id}`)}
          />
        </PhotoHeader>
      }
    >
      <Section title="Your countdown">
        <Timeline
          compact
          items={[
            { icon: 'check', tone: 'mint', title: 'You’re in', sub: `${pounds(tiers.premium.price)} paid` },
            { icon: 'users', title: 'The group', sub: `${count} of ${of} paid`, progress: { value: count, max: of } },
            {
              icon: 'zap', tone: 'butter', title: `${booking.dateShort}, ${booking.time}`,
              sub: `Meet in ${booking.place}. Teams drawn when you’re together.`,
            },
          ]}
          airy
        />
      </Section>
    </Screen>
  )
}
