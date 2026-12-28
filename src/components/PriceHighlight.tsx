import { cx } from './cx'
import './PriceHighlight.css'

type Props = {
  amount: string
  unit?: string
  /** Without the yellow bar, as on the tier cards. */
  plain?: boolean
  /** The size used in lists and grids. */
  small?: boolean
  /** The size used on tickets. */
  big?: boolean
}

export function PriceHighlight({ amount, unit = 'pp', plain, small, big }: Props) {
  return (
    <span className={cx('price', !plain && 'price--highlight', big && 'price--big')}>
      <span className={cx('price__amount', big ? 'type-big' : small ? 'type-headline' : 'type-t3')}>{amount}</span>
      {unit && <span className="price__unit type-caption">{unit}</span>}
    </span>
  )
}
