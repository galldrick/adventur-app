import { Navigate, useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { FactTile } from '../../components/FactTile'
import { OrganiserCard } from '../../components/GuestCards'
import { IconTile } from '../../components/IconTile'
import { PhotoHeader, RisingSheet } from '../../components/PhotoHeader'
import { Heading, Screen } from '../../components/Screen'
import { useGoBack } from '../../components/useGoBack'
import { booking, guestPhotos } from '../../data/booking'
import { experiences, tiers } from '../../data/experiences'
import { people } from '../../data/people'
import { guestPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** The invite, opened in the app. */
export function GuestPreview() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const close = useGoBack('/welcome')
  const { count } = guestPayments(state)
  if (state.guest.paid) return <Navigate to={`/join/${booking.invitePath}/done`} replace />
  return (
    <Screen
      hero={
        <PhotoHeader
          photo="champ" height={360}
          buttons={<IconTile icon="close" tone="glass" shape="round" label="Close" onClick={close} />}
        />
      }
      footer={
        <ActionBar summary={{ label: 'Your share', value: pounds(tiers.premium.price) }}>
          <Button icon="arrow" onClick={() => navigate(`/join/${booking.invitePath}/pay`)}>Pay my share</Button>
        </ActionBar>
      }
    >
      <RisingSheet>
        <Heading
          overline="You’re invited"
          title={experiences[booking.experience].name}
          text={`${booking.dateShort} · ${booking.time} · ${booking.place}`}
        />
        <OrganiserCard
          photo={people.alex.photo} title={`${people.alex.first} is organising`}
          sub={`${count} friends have already paid`} friends={guestPhotos}
        />
        <CardRow>
          <FactTile highlight icon="users" value="Two teams, drawn on the day" />
          <FactTile highlight icon="pound" value="Same challenges, different budgets" />
          <FactTile highlight icon="trophy" value="Scores and a winner" />
        </CardRow>
      </RisingSheet>
    </Screen>
  )
}
