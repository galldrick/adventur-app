import type { CSSProperties } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Glass.css'
import './IconTile.css'

type Props = {
  icon: IconName
  size?: 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96
  tone?: 'white' | 'soft' | 'butter' | 'mint' | 'forest' | 'yellow' | 'ink' | 'ink-yellow' | 'dark' | 'on-dark' | 'glass'
  /** Square tiles have an 8 radius, tappable controls 12, round tiles are circles. */
  shape?: 'square' | 'control' | 'round'
  filled?: boolean | 'solid'
  /** Overrides the icon size that goes with the tile size. */
  iconSize?: 16 | 20 | 24
  /** With a label and onClick the tile becomes a button. */
  label?: string
  onClick?: () => void
}

export function IconTile({
  icon, size = 40, tone = 'white', shape = 'square', filled, iconSize, label, onClick,
}: Props) {
  const className = cx(
    'icon-tile',
    `icon-tile--${shape}`,
    tone === 'glass' ? 'glass' : `icon-tile--${tone}`,
  )
  const style = { '--tile-size': `${size}px` } as CSSProperties
  const glyph = <Icon name={icon} size={iconSize ?? (size <= 32 ? 16 : size >= 56 ? 24 : 20)} filled={filled} />
  return onClick ? (
    <button type="button" className={className} style={style} aria-label={label} onClick={onClick}>
      {glyph}
    </button>
  ) : (
    <span className={className} style={style}>{glyph}</span>
  )
}

/** The empty circle on whatever isn't picked or done. */
export const EmptyMark = () => <span className="empty-mark" />

/** The yellow tick shown on whatever is selected. */
export function CheckBadge({ size = 24 }: { size?: 24 | 28 }) {
  return <IconTile icon="check" size={size} tone="yellow" shape="round" />
}
