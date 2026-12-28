import type { CSSProperties, ReactNode } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'
import { photoUrl, type PhotoName } from './images'
import './Ticket.css'

type Props = {
  /** Without a photo the top is ink with a zap. */
  photo?: PhotoName
  title: string
  sub?: string
  caption?: string
  value?: string
  /** Floats on the photo, usually a DateTag. */
  onPhoto?: ReactNode
  /** Goes under the title, e.g. pills. */
  children?: ReactNode
  /** Replaces the caption, value and aside. */
  footer?: ReactNode
  surface?: 'white' | 'soft'
  /** Right side of the footer, usually an IconTile. */
  aside?: ReactNode
  /** The colour behind the ticket, so the notches look cut out. */
  behind?: 'yellow' | 'white' | 'soft'
  tilted?: boolean
}

export function Ticket({
  photo, title, sub, caption, value, aside, onPhoto, children, footer,
  surface = 'white', behind = 'yellow', tilted,
}: Props) {
  return (
    <div
      className={cx('ticket', `ticket--${surface}`, tilted && 'ticket--tilted')}
      style={{ '--ticket-behind': `var(--${behind})` } as CSSProperties}
    >
      <div className="ticket__photo">
        {photo ? <img src={photoUrl(photo)} alt="" /> : <Icon name="zap" size={24} />}
        {onPhoto && <div className="ticket__on-photo">{onPhoto}</div>}
      </div>
      <div className="ticket__body">
        <span className="type-t3">{title}</span>
        {sub && <span className="ticket__sub type-label">{sub}</span>}
        {children}
      </div>
      <div className="ticket__tear">
        <svg width="100%" height="2" aria-hidden>
          <line x1="0" x2="100%" y1="1" y2="1" stroke="var(--stone)" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      </div>
      <div className="ticket__footer">
        {footer ?? (
          <>
            <div>
              <div className="ticket__caption type-caption">{caption}</div>
              <div className="type-t3">{value}</div>
            </div>
            {aside}
          </>
        )}
      </div>
    </div>
  )
}
