import { Icon } from './Icon'
import { Ring } from './Ring'
import './PaymentCards.css'

/** The dark summary that opens Group payments. */
export function PaymentsCard({ paid, of, amount, sub, onClick }: {
  paid: number; of: number; amount: string; sub: string; onClick: () => void
}) {
  return (
    <button type="button" className="payments-card" onClick={onClick}>
      <Ring value={paid} max={of} size={64} track="var(--dark-track)" label={`${paid} of ${of} paid`} />
      <span className="payments-card__text">
        <span className="payments-card__caption type-caption">Group payments</span>
        <span className="type-headline">{amount}</span>
        <span className="payments-card__sub type-caption">{sub}</span>
      </span>
      <Icon name="next" />
    </button>
  )
}

/** The large ring with the money collected so far. */
export function PaymentsRing({ paid, of, collected, total }: {
  paid: number; of: number; collected: string; total: string
}) {
  return (
    <div className="payments-ring">
      <Ring value={paid} max={of} label={`${paid} of ${of} paid`}>
        <span className="type-big">{collected}</span>
        <span className="payments-ring__total type-callout">of {total}</span>
        <span className="payments-ring__count type-label">{paid} of {of} paid</span>
      </Ring>
    </div>
  )
}

/** The small ring on a booking photo. */
export function PaidRing({ paid, of }: { paid: number; of: number }) {
  return (
    <Ring value={paid} max={of} size={48} track="var(--white)" label={`${paid} of ${of} paid`}>
      <span className="paid-ring__count">{paid}/{of}</span>
    </Ring>
  )
}

/** How long is left before unpaid shares are charged. */
export function DeadlineCard({ days, text }: { days: number; text: string }) {
  return (
    <div className="deadline-card">
      <h1 className="deadline-card__days">
        <span className="type-hero">{days}</span>
        <span className="type-t3">{days === 1 ? 'day' : 'days'} left to pay</span>
      </h1>
      <span className="deadline-card__text type-label">{text}</span>
    </div>
  )
}
