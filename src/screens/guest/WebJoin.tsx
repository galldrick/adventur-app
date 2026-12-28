import { Navigate, useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { AvatarStack } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { FactTile } from '../../components/FactTile'
import { BrandTag, GroupProgress, InviteHeading } from '../../components/GuestCards'
import { PhotoHeader, RisingSheet } from '../../components/PhotoHeader'
import { SafariBar } from '../../components/SafariBar'
import { Screen } from '../../components/Screen'
import { booking, guestPhotos } from '../../data/booking'
import { experiences, tiers } from '../../data/experiences'
import { people } from '../../data/people'
import { guestPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** The page behind the invite link. It's a website, so there are no tabs. */
export function WebJoin() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { count, of } = guestPayments(state)
  const page = `/j/${booking.invitePath}`
  if (state.guest.paid) return <Navigate to={`${page}/paid`} replace />
  const pay = () => navigate(`${page}/pay`)
  return (
    <Screen
      hero={<PhotoHeader photo="champ" height={330}><BrandTag /></PhotoHeader>}
      footer={
        <ActionBar summary={{ label: 'Your share', value: pounds(tiers.premium.price) }}>
          <Button variant="dark" onClick={pay}>Join and pay with Apple Pay</Button>
          {/* TODO(decision): the card and Google Pay form isn't designed, so this opens the same sheet */}
          <Button variant="soft" onClick={pay}>Card or Google Pay</Button>
          <SafariBar address={booking.inviteLink} />
        </ActionBar>
      }
    >
      <RisingSheet>
        <InviteHeading
          photo={people.alex.photo} from={`${people.alex.first} invited you to`}
          title={experiences[booking.experience].name} badge="No app needed"
        />
        <CardRow>
          <FactTile highlight icon="calendar" caption="When" value={booking.dateShort} />
          <FactTile icon="clock" caption="Time" value={`${booking.time}, 4–5 hrs`} />
          <FactTile icon="pin" caption="Where" value={booking.place} />
        </CardRow>
        <GroupProgress lead={<AvatarStack photos={guestPhotos} more={count - guestPhotos.length} size={28} />} paid={count} of={of} />
      </RisingSheet>
    </Screen>
  )
}
