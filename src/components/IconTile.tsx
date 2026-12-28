import type { CSSProperties } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Glass.css'
import './IconTile.css'

type Props = {
  icon: IconName
  size?: 24 | 32 | 36 | 40 | 48 | 56 | 64
  tone?: 'white' | 'soft' | 'yellow' | 'ink' | 'ink-yellow' | 'dark' | 'glass'
  /** Square tiles have an 8 radius, tappable controls 12, round tiles are circles. */
  shape?: 'square' | 'control' | 'round'
  filled?: boolean
  /** With a label and onClick the tile becomes a button. */
  label?: string
  onClick?: () => void
}

export function IconTile({
  icon, size = 40, tone = 'white', shape = 'square', filled, label, onClick,
}: Props) {
  const className = cx(
    'icon-tile',
    `icon-tile--${shape}`,
    tone === 'glass' ? 'glass' : `icon-tile--${tone}`,
  )
  const style = { '--tile-size': `${size}px` } as CSSProperties
  const glyph = <Icon name={icon} size={size <= 32 ? 16 : size >= 56 ? 24 : 20} filled={filled} />
  return onClick ? (
    <button type="button" className={className} style={style} aria-label={label} onClick={onClick}>
      {glyph}
    </button>
  ) : (
    <span className={className} style={style}>{glyph}</span>
  )
}

/** The yellow tick shown on whatever is selected. */
export function CheckBadge() {
  return <IconTile icon="check" size={24} tone="yellow" shape="round" />
}
