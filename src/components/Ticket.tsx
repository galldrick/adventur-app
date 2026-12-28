import type { CSSProperties, ReactNode } from 'react'
import { cx } from './cx'
import { photoUrl, type PhotoName } from './images'
import './Ticket.css'

type Props = {
  photo: PhotoName
  title: string
  sub: string
  caption: string
  value: string
  /** Right side of the footer, usually an IconTile. */
  aside?: ReactNode
  /** The colour behind the ticket, so the notches look cut out. */
  behind?: 'yellow' | 'white' | 'soft'
  tilted?: boolean
}

export function Ticket({
  photo, title, sub, caption, value, aside, behind = 'yellow', tilted,
}: Props) {
  return (
    <div
      className={cx('ticket', tilted && 'ticket--tilted')}
      style={{ '--ticket-behind': `var(--${behind})` } as CSSProperties}
    >
      <img className="ticket__photo" src={photoUrl(photo)} alt="" />
      <div className="ticket__body">
        <span className="type-t3">{title}</span>
        <span className="ticket__sub type-label">{sub}</span>
      </div>
      <div className="ticket__tear">
        <svg width="100%" height="2" aria-hidden>
          <line x1="0" x2="100%" y1="1" y2="1" stroke="var(--stone)" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      </div>
      <div className="ticket__footer">
        <div>
          <div className="ticket__caption type-caption">{caption}</div>
          <div className="type-t3">{value}</div>
        </div>
        {aside}
      </div>
    </div>
  )
}
