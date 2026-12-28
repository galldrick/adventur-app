import { useId, type CSSProperties, type ReactNode } from 'react'
import { cx } from './cx'
import './TeamPattern.css'

type Props = {
  /** Team 1 is solid (ink, or yellow when it's yours on a dark screen); Team 2 is stripes. */
  pattern: 'ink' | 'yellow' | 'stripes'
  style?: CSSProperties
  className?: string
  children?: ReactNode
}

/** Teams are told apart by pattern, never by colour. */
export function TeamPattern({ pattern, style, className, children }: Props) {
  const id = useId()
  return (
    <div className={cx('team-pattern', `team-pattern--${pattern}`, className)} style={style}>
      {pattern === 'stripes' && (
        <svg className="team-pattern__stripes" aria-hidden>
          <pattern id={id} width="7.07" height="7.07" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="4" height="7.07" fill="var(--ink)" />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      )}
      {children && <div className="team-pattern__content">{children}</div>}
    </div>
  )
}

/** The team's name on its pattern. */
export function TeamSticker({ tone, large, children }: { tone: 'yellow' | 'ink'; large?: boolean; children: ReactNode }) {
  return <span className={cx('team-sticker', `team-sticker--${tone}`, large && 'team-sticker--large', 'type-t3')}>{children}</span>
}
