import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarStack } from '../../components/Avatar'
import { IconTile } from '../../components/IconTile'
import { NotificationRow } from '../../components/NotificationRow'
import { Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { people } from '../../data/people'
import { bookedHonour } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import './Organiser.css'

/** A snapshot from four days before the deadline, so its numbers don't follow the other screens. */
export function Inbox() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack('/explore')
  const honour = bookedHonour(state)
  const open = (page = '') => navigate(`/booking/${booking.id}${page}`)

  return (
    <Screen tab="Bookings">
      <div className="notification-list">
        <TopNav title="Notifications" onLeft={goBack} />
        <h2 className="notification-list__title type-label">Today</h2>
        <NotificationRow
          surface="soft"
          leading={<Avatar photo={people.mia.photo} />}
          title="Mia paid her share" sub="9 of 11 paid · £1,080" time="2m"
          onClick={() => open('/payments')}
        />
        <NotificationRow
          surface="butter"
          leading={<IconTile icon="pound" tone="yellow" shape="round" />}
          title="2 shares still to pay" sub="Deadline in 4 days. Reminders sent." time="9:00"
          onClick={() => open('/deadline')}
        />
        <h2 className="notification-list__title type-label">This week</h2>
        <NotificationRow
          leading={<IconTile icon="clock" tone="soft" shape="round" />}
          title="1 week to go" sub={`${experiences[booking.experience].name}, ${booking.dateShort}`} time="Sat"
          onClick={() => open()}
        />
        <NotificationRow
          leading={<AvatarStack photos={['chips', 'flash']} size={28} />}
          title="Ben and Sam joined" sub="From your invite link" time="Thu"
          onClick={() => open()}
        />
        {honour?.surprise && (
          <NotificationRow
            leading={<IconTile icon="gift" tone="ink-yellow" shape="round" />}
            title={`${honour.name} added`} sub="Surprise on. No invite sent." time="Tue"
            onClick={() => open('/guest-of-honour')}
          />
        )}
      </div>
    </Screen>
  )
}
