import { cx } from './cx'
import type { IconName } from './Icon'
import { IconTile } from './IconTile'
import './TopNav.css'

type Props = {
  title?: string
  /** Left tile: a back arrow or a close cross. */
  left?: 'back' | 'close'
  onLeft?: () => void
  right?: { icon: IconName; label: string; onClick: () => void }
  onDark?: boolean
}

export function TopNav({ title, left = 'back', onLeft, right, onDark }: Props) {
  const tone = onDark ? 'ink' : 'white'
  return (
    <div className={cx('top-nav', onDark && 'top-nav--on-dark')}>
      {onLeft ? (
        <IconTile
          icon={left}
          tone={tone}
          shape="control"
          label={left === 'back' ? 'Back' : 'Close'}
          onClick={onLeft}
        />
      ) : <span />}
      <span className="top-nav__title">{title}</span>
      {right ? (
        <IconTile icon={right.icon} tone={tone} shape="control" label={right.label} onClick={right.onClick} />
      ) : <span />}
    </div>
  )
}
