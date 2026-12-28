import type { ReactNode } from 'react'
import type { PhotoName } from './images'
import { Thumb } from './Thumb'
import './AnchorCard.css'

type Props = {
  photo?: PhotoName
  title: string
  sub: string
  /** Right side, instead of the action. */
  aside?: ReactNode
  action?: string
  onAction?: () => void
}

/** Reminds people what they're booking, at the top of each step. */
export function AnchorCard({ photo, title, sub, aside, action = 'Edit', onAction }: Props) {
  return (
    <div className="anchor-card">
      <Thumb photo={photo} width={56} height={56} />
      <div className="anchor-card__text">
        <span className="type-headline">{title}</span>
        <span className="anchor-card__sub type-caption">{sub}</span>
      </div>
      {aside}
      {onAction && (
        <button type="button" className="anchor-card__action" onClick={onAction}>{action}</button>
      )}
    </div>
  )
}
