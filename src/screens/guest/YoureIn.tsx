import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { PerksCard, YoureInRing } from '../../components/GuestCards'
import { Heading, Screen } from '../../components/Screen'
import { booking } from '../../data/booking'
import { tiers } from '../../data/experiences'
import { guestPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

export function YoureIn() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { count, of } = guestPayments(state)
  return (
    <Screen
      footer={
        <ActionBar>
          <Button onClick={() => navigate('/create-account', { state: { next: '/bookings' } })}>
            Create an account
          </Button>
          <Button variant="ghost" onClick={() => navigate(`/join/${booking.invitePath}/email`)}>
            Not now, email me updates
          </Button>
        </ActionBar>
      }
    >
      <YoureInRing paid={count} of={of} />
      <Heading title="You’re in" text={`Your ${pounds(tiers.premium.price)} is paid. See you ${booking.dateLong}.`} />
      <PerksCard
        title="Make an account and get"
        perks={[
          { icon: 'bell', text: 'Day-of alerts' },
          { icon: 'camera', text: 'The photo gallery' },
          { icon: 'history', text: 'Your history' },
        ]}
      />
    </Screen>
  )
}
