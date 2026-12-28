import { Logo } from './Logo'
import './NotificationCard.css'

/** What a phone notification from Adventur looks like. */
export function NotificationCard({ title, text, time, width }: {
  title: string; text: string; time: string; width?: number
}) {
  return (
    <div className="notification-card" style={{ width }}>
      <Logo size={36} />
      <span className="notification-card__text">
        <span className="type-label">{title}</span>
        <span className="notification-card__detail type-caption">{text}</span>
      </span>
      <span className="notification-card__time type-caption">{time}</span>
    </div>
  )
}
