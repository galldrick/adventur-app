import type { ReactNode } from 'react'
import { cx } from './cx'
import './NotificationRow.css'

/** One line in the inbox. New ones have a background; `butter` asks for something to be done. */
export function NotificationRow({ leading, title, sub, time, surface = 'none', onClick }: {
  leading: ReactNode; title: string; sub: string; time: string
  surface?: 'none' | 'soft' | 'butter'; onClick: () => void
}) {
  return (
    <button type="button" className={cx('notification-row', `notification-row--${surface}`)} onClick={onClick}>
      {leading}
      <span className="notification-row__text">
        <span className="type-label">{title}</span>
        <span className="notification-row__sub type-caption">{sub}</span>
      </span>
      <span className="notification-row__time type-caption">{time}</span>
    </button>
  )
}
