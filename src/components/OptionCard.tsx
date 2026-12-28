import type { ReactNode } from 'react'
import { cx } from './cx'
import type { IconName } from './Icon'
import { CheckBadge, IconTile } from './IconTile'
import { photoUrl, type PhotoName } from './images'
import './OptionCard.css'

type Props = {
  title: string
  sub?: string
  selected?: boolean
  onSelect?: () => void
  icon?: IconName
  /** With a photo the card becomes a tier card. */
  photo?: PhotoName
  photoHeight?: number
  /** Goes between the title and the text, e.g. a price. */
  children?: ReactNode
}

export function OptionCard({ title, sub, selected = false, onSelect, icon, photo, photoHeight, children }: Props) {
  return (
    <button
      type="button"
      className={cx('option-card', selected && 'option-card--selected', photo && 'option-card--photo')}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {photo && <img className="option-card__photo" src={photoUrl(photo)} style={{ height: photoHeight }} alt="" />}
      {selected && <span className="option-card__check"><CheckBadge /></span>}
      <span className="option-card__body">
        {icon && <IconTile icon={icon} tone={selected ? 'yellow' : 'white'} />}
        <span className="type-headline">{title}</span>
        {children}
        {sub && <span className="option-card__sub type-caption">{sub}</span>}
      </span>
    </button>
  )
}
