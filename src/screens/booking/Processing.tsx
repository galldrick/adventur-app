import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '../../components/Avatar'
import { Ring } from '../../components/Ring'
import { Heading, Screen } from '../../components/Screen'
import { StepList } from '../../components/StepList'
import { usePrototype } from '../../state/PrototypeProvider'
import { useDraft } from '../../state/useDraft'
import './Booking.css'

const STEP_TIME = 1300

/** Pretends to take the payment, then moves on by itself. */
export function Processing() {
  const { state, update } = usePrototype()
  const { day, date } = useDraft()
  const navigate = useNavigate()
  const [done, setDone] = useState(0)
  const [declined] = useState(state.paymentFails)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (declined) {
        // Only this payment fails, so "Try again" works
        update({ paymentFails: false })
        navigate('/book/failed', { replace: true })
      } else if (done === 2) {
        // The booking then opens as drawn, a few days on: 8 paid, or everyone if it was paid in full
        update({ bookingMade: true, role: 'organiser', paid: state.draft.pay === 'full' ? 11 : 8 })
        navigate('/book/done', { replace: true })
      } else {
        setDone(done + 1)
      }
    }, STEP_TIME)
    return () => clearTimeout(timer)
  }, [declined, done, navigate, state.draft.pay, update])

  return (
    <Screen calm>
      <div className="booking-progress">
        <Ring value={done} max={3} size={180} label="Booking progress">
          {day.photo
            ? <Avatar photo={day.photo} size={140} />
            : <Avatar icon="zap" tone="ink" size={140} />}
        </Ring>
      </div>
      <Heading centre title="Booking your day" text="This takes a few seconds. Don’t close the app." />
      <StepList
        done={done}
        steps={['Payment confirmed', `Holding ${date.withMonth}`, 'Making your invite link']}
      />
    </Screen>
  )
}
