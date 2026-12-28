import type { CSSProperties, ReactNode } from 'react'
import { cx } from './cx'
import { photoUrl, type PhotoName } from './images'
import './Collage.css'

type Placed = { x: number; y: number; tilt?: number }

const place = ({ x, y, tilt = 0 }: Placed): CSSProperties => ({ left: x, top: y, rotate: `${tilt}deg` })

/** An area where tilted photos and stickers are placed by position, as in Figma. */
export function Collage({ height, children }: { height: number; children: ReactNode }) {
  return <div className="collage" style={{ height }}>{children}</div>
}

export function CollageItem({ children, ...placed }: Placed & { children: ReactNode }) {
  return <div className="collage__item" style={place(placed)}>{children}</div>
}

export function CollagePhoto({ photo, width, height, faded, round, ...placed }: Placed & {
  photo: PhotoName; width: number; height: number; faded?: boolean
  /** The slightly rounder corners used on photo headers. */
  round?: boolean
}) {
  return (
    <img
      className={cx('collage__item', 'collage__photo', faded && 'collage__photo--faded', round && 'collage__photo--round')}
      style={{ ...place(placed), width, height }}
      src={photoUrl(photo)}
      alt=""
    />
  )
}

export function Sticker({ small, large, children, ...placed }: Placed & { small?: boolean; large?: boolean; children: ReactNode }) {
  return (
    <span className={cx('collage__item', 'sticker', small && 'sticker--small', large && 'sticker--large')} style={place(placed)}>
      {children}
    </span>
  )
}
