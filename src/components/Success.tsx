import { cx } from './cx'
import { Icon } from './Icon'
import { IconTile } from './IconTile'
import './Success.css'

/** A green reassurance line with a tick. */
export function SuccessNote({ strong, children }: { strong?: boolean; children: string }) {
  return (
    <p className={cx('success-note', strong ? 'type-label' : 'type-caption')}>
      <Icon name="check" size={16} />
      <span>{children}</span>
    </p>
  )
}

/** Something worked, with a line of detail. */
export function SuccessCard({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="success-card" role="status">
      <IconTile icon="check" size={32} tone="forest" shape="round" />
      <span className="success-card__text">
        <span className="type-headline">{title}</span>
        <span className="type-caption">{sub}</span>
      </span>
    </div>
  )
}
