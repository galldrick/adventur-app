import type { ReactNode } from 'react'
import { Glass } from './Glass'
import { IconTile } from './IconTile'
import { photoUrl, type PhotoName } from './images'
import './PhotoCard.css'

type Props = {
  photo: PhotoName
  height?: number
  /** The glass strip along the bottom. */
  title?: string
  sub?: string
  /** Right side of the strip, usually a PriceHighlight. */
  aside?: ReactNode
  /** Top left, usually a Pill. */
  tag?: ReactNode
  /** Top right, usually a Pill. */
  cornerTag?: ReactNode
  /** Replaces the title strip with anything else. */
  info?: ReactNode
  saved?: boolean
  onSave?: () => void
  onOpen?: () => void
}

export function PhotoCard({
  photo, height = 232, title, sub, aside, tag, cornerTag, info, saved = false, onSave, onOpen,
}: Props) {
  return (
    <div className="photo-card" style={{ height }}>
      <img className="photo-card__photo" src={photoUrl(photo)} alt="" />
      {onOpen && (
        <button type="button" className="photo-card__open" aria-label={title} onClick={onOpen} />
      )}
      {tag && <div className="photo-card__tag">{tag}</div>}
      {cornerTag && <div className="photo-card__tag photo-card__tag--right">{cornerTag}</div>}
      {onSave && (
        <div className="photo-card__heart">
          <IconTile
            icon="heart"
            size={32}
            tone="glass"
            shape="round"
            filled={saved}
            label={saved ? 'Remove from saved' : 'Save'}
            onClick={onSave}
          />
        </div>
      )}
      {info ? <Glass className="photo-card__info photo-card__info--custom">{info}</Glass> : title && (
        <Glass className="photo-card__info">
          <div className="photo-card__text">
            <span className="type-headline">{title}</span>
            {sub && <span className="photo-card__sub type-caption">{sub}</span>}
          </div>
          {aside}
        </Glass>
      )}
    </div>
  )
}
