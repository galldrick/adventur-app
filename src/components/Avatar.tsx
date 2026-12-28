import type { CSSProperties } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import { photoUrl, type PhotoName } from './images'
import './Avatar.css'

type Props = {
  photo?: PhotoName
  /** Shown when there's no photo: initials, "You" or "+4". */
  text?: string
  icon?: IconName
  tone?: 'soft' | 'ink' | 'yellow' | 'count'
  size?: 24 | 32 | 36 | 40 | 44 | 48 | 64 | 72 | 96
  ring?: boolean
  name?: string
}

export function Avatar({ photo, text, icon, tone = 'soft', size = 40, ring, name = '' }: Props) {
  return (
    <span
      className={cx('avatar', `avatar--${tone}`, ring && 'avatar--ring')}
      style={{ '--avatar-size': `${size}px` } as CSSProperties}
    >
      {photo ? <img className="avatar__photo" src={photoUrl(photo)} alt={name} /> : icon ? <Icon name={icon} /> : text}
    </span>
  )
}

type StackProps = { photos: PhotoName[]; more?: number; size?: Props['size'] }

export function AvatarStack({ photos, more, size = 36 }: StackProps) {
  return (
    <span className="avatar-stack">
      {photos.map((photo, i) => <Avatar key={i} photo={photo} size={size} ring />)}
      {more ? <Avatar text={`+${more}`} tone="count" size={size} ring /> : null}
    </span>
  )
}
