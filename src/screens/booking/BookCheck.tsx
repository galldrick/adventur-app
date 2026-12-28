import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { DateTag } from '../../components/Dates'
import { Pill } from '../../components/Pill'
import { PriceHighlight } from '../../components/PriceHighlight'
import { SuccessNote } from '../../components/Success'
import { Ticket } from '../../components/Ticket'
import { booking } from '../../data/booking'
import { pounds } from '../../state/derived'
import { useDraft } from '../../state/useDraft'
import { BookStep } from './BookStep'

export function BookCheck() {
  const { draft, day, tier, date, honour, total, today } = useDraft()
  const navigate = useNavigate()
  // Nothing is charged. TODO(decision): the card form isn't designed, so both buttons do the same
  const pay = () => navigate('/book/processing')
  return (
    <BookStep
      step={4}
      buttons={
        <>
          {draft.pay === 'split' && (
            <SuccessNote>Your friends are only charged when they pay from your link</SuccessNote>
          )}
          <Button variant="dark" onClick={pay}>Pay {pounds(today)} with Apple Pay</Button>
          <Button variant="soft" onClick={pay}>Card or Google Pay</Button>
        </>
      }
    >
      <Ticket
        surface="soft"
        behind="white"
        photo={day.photo}
        title={day.name}
        onPhoto={<DateTag weekday={date.weekday} day={date.day} month={date.month} />}
        footer={
          <>
            <div className="booking-total">
              <span className="booking-total__caption type-caption">You pay today</span>
              <PriceHighlight big amount={pounds(today)} unit="" />
            </div>
            <div className="booking-total booking-total--right">
              <span className="booking-total__caption type-caption">Group total</span>
              <span className="type-t3">{pounds(total)}</span>
            </div>
          </>
        }
      >
        <div className="booking-pills">
          <Pill variant="white" icon="clock">{booking.time}, {day.length.replace('hours', 'hrs')}</Pill>
          <Pill variant="white" icon="pin">{booking.place}</Pill>
          <Pill variant="white" icon="users">{draft.people}{honour ? ` · ${honour} free` : ' people'}</Pill>
          {tier && <Pill variant="white" icon="star">{tier.name}</Pill>}
        </div>
      </Ticket>
    </BookStep>
  )
}
