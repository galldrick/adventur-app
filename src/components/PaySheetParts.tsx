import { Icon } from './Icon'
import './PaySheetParts.css'

/** The card that will be charged. */
export function CardChoice({ title, sub }: { title: string; sub: string }) {
  // TODO(decision): choosing another card isn't designed, so the arrow is only drawn
  return (
    <div className="card-choice">
      <span className="card-choice__card" />
      <span className="card-choice__text">
        <span className="type-headline">{title}</span>
        <span className="card-choice__sub type-caption">{sub}</span>
      </span>
      <Icon name="next" size={16} />
    </div>
  )
}

export function PayTotal({ item, total }: { item: string; total: string }) {
  return (
    <div className="pay-total">
      <div className="pay-total__line type-callout"><span className="pay-total__item">{item}</span>{total}</div>
      <div className="pay-total__line">
        <span className="type-headline">Pay Adventur</span>
        <span className="type-t3">{total}</span>
      </div>
    </div>
  )
}

/** Stands in for the iPhone's side button: tapping it pays. */
export function DoubleClickToPay({ paying, onPay }: { paying: boolean; onPay: () => void }) {
  return (
    <button type="button" className="double-click type-label" aria-busy={paying} disabled={paying} onClick={onPay}>
      <span className="double-click__side-button" />
      Double-click to pay
    </button>
  )
}
