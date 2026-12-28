import type { CSSProperties, ReactNode } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'
import { photoUrl, type PhotoName } from './images'
import './Thumb.css'

type Props = {
  /** Without a photo it's the Mystery Day look: ink with a yellow zap. */
  photo?: PhotoName
  width?: number
  height?: number
  rounded?: 12 | 16
  /** Sits on top of the photo. */
  children?: ReactNode
}

export function Thumb({ photo, width, height = 56, rounded = 12, children }: Props) {
  const style = { width: width ?? '100%', height } as CSSProperties
  return (
    <span className={cx('thumb', `thumb--${rounded}`)} style={style}>
      {photo ? <img className="thumb__photo" src={photoUrl(photo)} alt="" /> : <Icon name="zap" size={24} />}
      {children}
    </span>
  )
}
