import { IconTile } from './IconTile'
import './BankCard.css'

/** The tilted card on "That didn't go through". */
export function BankCard({ number, name }: { number: string; name: string }) {
  return (
    <div className="bank-card-area">
      <div className="bank-card">
        <span className="type-label">{number}</span>
        <span className="bank-card__chip" />
        <span className="bank-card__name type-caption">{name}</span>
      </div>
      <span className="bank-card__badge"><IconTile icon="info" size={56} tone="butter" shape="round" /></span>
    </div>
  )
}
