import type { ReactNode } from 'react'
import { cx } from './cx'
import { photoUrl, type PhotoName } from './images'
import { StatusBar } from './StatusBar'
import './PhotoHeader.css'

/** A full-width photo behind the status bar. Put a RisingSheet under it. */
export function PhotoHeader({ photo, height, flat, buttons, children }: {
  photo: PhotoName; height: number
  /** The content starts below the photo instead of overlapping it. */
  flat?: boolean
  /** Round buttons along the top. */
  buttons?: ReactNode
  /** Stickers, placed by position. */
  children?: ReactNode
}) {
  return (
    <div className={cx('photo-header', flat && 'photo-header--flat')} style={{ height }}>
      <img className="photo-header__photo" src={photoUrl(photo)} style={{ height }} alt="" />
      <StatusBar tone="light" overlay />
      {buttons && <div className="photo-header__buttons">{buttons}</div>}
      {children}
    </div>
  )
}

/** A heading in the sheet with something on its right. */
export function SheetTop({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return <div className="sheet-top">{children}{aside}</div>
}

/** The white content area below a PhotoHeader. */
export function RisingSheet({ flat, children }: { flat?: boolean; children: ReactNode }) {
  return <div className={cx('rising-sheet', flat && 'rising-sheet--flat')}>{children}</div>
}
