import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'
import './ListRow.css'

type Props = {
  /** Usually an Avatar or IconTile. */
  leading?: ReactNode
  title: ReactNode
  sub?: ReactNode
  /** Darker supporting text, for instructions rather than details. */
  strongSub?: boolean
  trailing?: ReactNode
  /** Shows the arrow that means "opens another screen". */
  arrow?: boolean | 'small'
  surface?: 'none' | 'soft' | 'butter' | 'ink'
  /** Slightly tighter, used with round avatars. */
  compact?: boolean
  /** A little more air between the two lines. */
  roomy?: boolean
  /** For rows you pick from a list. */
  selected?: boolean
  onClick?: () => void
}

export function ListRow({
  leading, title, sub, strongSub, trailing, arrow, surface = 'none', compact, roomy, selected, onClick,
}: Props) {
  const className = cx('list-row', `list-row--${surface}`, compact && 'list-row--compact', roomy && 'list-row--roomy')
  const content = (
    <>
      {leading}
      <span className="list-row__text">
        <span className="type-headline">{title}</span>
        {sub && (
          <span className={cx('list-row__sub', 'type-caption', strongSub && 'list-row__sub--strong')}>
            {sub}
          </span>
        )}
      </span>
      {trailing}
      {arrow === 'small'
        ? <span className="list-row__small-arrow"><Icon name="next" size={16} /></span>
        : arrow && <Icon name="next" />}
    </>
  )
  return onClick ? (
    <button type="button" className={className} aria-pressed={selected} onClick={onClick}>{content}</button>
  ) : (
    <div className={className}>{content}</div>
  )
}
