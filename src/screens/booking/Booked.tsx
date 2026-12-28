import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Confetti } from '../../components/Confetti'
import { IconTile } from '../../components/IconTile'
import { Screen } from '../../components/Screen'
import { Ticket } from '../../components/Ticket'
import { booking } from '../../data/booking'
import { usePrototype } from '../../state/PrototypeProvider'
import { useDraft } from '../../state/useDraft'
import './Booking.css'

export function Booked() {
  const { state } = usePrototype()
  const { draft, day, date, honour, friends } = useDraft()
  const navigate = useNavigate()
  const invite = `${friends} ${friends === 1 ? 'friend' : 'friends'} to invite`
  const secret = honour && state.surprise ? `, ${honour} stays a surprise` : ''
  return (
    <Screen
      surface="yellow"
      backdrop={<Confetti />}
      footer={
        <ActionBar surface="none">
          <Button variant="dark" icon="share" onClick={() => navigate('/book/done/share')}>Share invite</Button>
          <Button variant="white" onClick={() => navigate(`/booking/${booking.id}`)}>View booking</Button>
        </ActionBar>
      }
    >
      <div className="booked-ticket">
        <div className="booked-ticket__size">
          <Ticket
            tilted
            photo={day.photo}
            title={day.name}
            sub={`${date.short} · ${booking.time} · ${draft.people} people`}
            caption="Invite code"
            value={booking.inviteCode}
            aside={<IconTile icon="grid" size={48} tone="soft" shape="control" />}
          />
        </div>
      </div>
      <div className="booked-text">
        <h1 className="type-big">You’re booked!</h1>
        <p className="type-callout">Now get your group in. {invite}{secret}.</p>
      </div>
    </Screen>
  )
}
