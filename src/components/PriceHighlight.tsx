import { cx } from './cx'
import './PriceHighlight.css'

type Props = {
  amount: string
  unit?: string
  /** Without the yellow bar, as on the tier cards. */
  plain?: boolean
}

export function PriceHighlight({ amount, unit = 'pp', plain }: Props) {
  return (
    <span className={cx('price', !plain && 'price--highlight')}>
      <span className="price__amount type-t3">{amount}</span>
      {unit && <span className="price__unit type-caption">{unit}</span>}
    </span>
  )
}
