import { Navigate } from 'react-router-dom'
import { CardRow } from '../../components/CardRow'
import { FactTile } from '../../components/FactTile'
import { GroupProgress, MysteryTeams } from '../../components/GuestCards'
import { IconTile } from '../../components/IconTile'
import { PhotoHeader, RisingSheet, SheetTop } from '../../components/PhotoHeader'
import { Pill } from '../../components/Pill'
import { Heading, Screen } from '../../components/Screen'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { people } from '../../data/people'
import { guestPayments } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** The booking as a guest sees it: nothing to manage. */
export function GuestBooking() {
  const { state } = usePrototype()
  const goBack = useGoBack('/bookings')
  const { count, of } = guestPayments(state)
  if (!state.guest.paid) return <Navigate to={`/join/${booking.invitePath}`} replace />
  return (
    <Screen
      tab="Bookings"
      hero={
        <PhotoHeader
          photo="champ" height={320}
          buttons={<IconTile icon="back" tone="glass" shape="round" label="Back" onClick={goBack} />}
        />
      }
    >
      <RisingSheet>
        <SheetTop aside={<Pill variant="mint" icon="check">Paid</Pill>}>
          <Heading overline={`${people.alex.first}’s booking`} title={experiences[booking.experience].name} />
        </SheetTop>
        <CardRow>
          <FactTile highlight icon="calendar" caption="Date" value={booking.dateShort} />
          <FactTile icon="clock" caption="Starts" value={booking.time} />
          <FactTile icon="pin" caption="Where" value={booking.place} />
        </CardRow>
        <MysteryTeams title="Your team is drawn on the day" sub="No spoilers until everyone’s together." />
        <GroupProgress lead={<h2 className="type-headline">The group</h2>} paid={count} of={of} />
      </RisingSheet>
    </Screen>
  )
}
