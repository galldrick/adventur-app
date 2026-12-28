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
  size?: 24 | 28 | 32 | 36 | 40 | 44 | 48 | 56 | 64 | 72 | 96 | 140
  /** An outline: white and thin unless it says otherwise. */
  ring?: boolean | 'ink' | 'dark' | 'thick' | 'yellow'
  name?: string
}

export function Avatar({ photo, text, icon, tone = 'soft', size = 40, ring, name = '' }: Props) {
  return (
    <span
      className={cx('avatar', `avatar--${tone}`, ring && 'avatar--ring', typeof ring === 'string' && `avatar--ring-${ring}`)}
      style={{ '--avatar-size': `${size}px` } as CSSProperties}
    >
      {photo ? <img className="avatar__photo" src={photoUrl(photo)} alt={name} /> : icon ? <Icon name={icon} /> : text}
    </span>
  )
}

type StackProps = {
  /** Starts the stack with text, e.g. "You". */
  first?: string
  photos: PhotoName[]; more?: number | string; size?: Props['size']
  /** `dark` matches the dark cards, and sits a little looser. */
  ring?: 'ink' | 'dark'
}

export function AvatarStack({ first, photos, more, size = 36, ring }: StackProps) {
  return (
    <span className={cx('avatar-stack', ring === 'dark' && 'avatar-stack--loose')}>
      {first && <Avatar text={first} tone="count" size={size} ring />}
      {photos.map((photo, i) => <Avatar key={i} photo={photo} size={size} ring={ring ?? true} />)}
      {more ? <Avatar text={typeof more === 'number' ? `+${more}` : more} tone="count" size={size} ring /> : null}
    </span>
  )
}
