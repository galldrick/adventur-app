import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { AvatarStack } from '../../components/Avatar'
import { Confetti, type ConfettiPiece } from '../../components/Confetti'
import { GetAppCard, GroupProgress } from '../../components/GuestCards'
import { IconTile } from '../../components/IconTile'
import { SafariBar } from '../../components/SafariBar'
import { Screen } from '../../components/Screen'
import { booking, guestPhotos } from '../../data/booking'
import { tiers } from '../../data/experiences'
import { people } from '../../data/people'
import { guestPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import './Guest.css'

const confetti: ConfettiPiece[] = [
  { x: 10.9, y: 12.6, turn: -20 }, { x: 82.7, y: 15.4, turn: 30 }, { x: 16.5, y: 48.6, turn: -45 },
  { x: 82, y: 44.4, turn: -15 }, { x: 49.7, y: 9.5, turn: -60 },
]

export function WebPaid() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { count, of } = guestPayments(state)
  return (
    <Screen
      surface="yellow"
      backdrop={<Confetti pieces={confetti} />}
      footer={<ActionBar surface="none"><SafariBar address={booking.inviteLink} /></ActionBar>}
    >
      <div className="web-paid">
        <IconTile icon="check" size={96} tone="ink-yellow" shape="round" />
        <div className="web-paid__text">
          <h1 className="type-big">You’re in!</h1>
          <p className="type-callout">
            {pounds(tiers.premium.price)} paid. {people.alex.first} can see you’re coming. We’ve emailed your receipt.
          </p>
        </div>
        <div className="web-paid__cards">
          <GroupProgress card lead={<AvatarStack photos={guestPhotos} more="You" size={28} />} paid={count} of={of} />
          {/* Goes straight to the app, as if it had just been installed and opened */}
          <GetAppCard onGet={() => navigate(`/join/${booking.invitePath}/done`)} />
        </div>
      </div>
    </Screen>
  )
}
