import { cx } from './cx'
import './StatTile.css'

type Props = {
  value: string | number
  caption: string
  tone?: 'soft' | 'butter' | 'yellow' | 'dark'
  /** The large live-score version, with the caption above the number. */
  score?: boolean
  /** The large number with the caption below, as on Profile. */
  big?: boolean
  /** Grey caption. */
  quiet?: boolean
}

export function StatTile({ value, caption, tone = 'soft', score, big, quiet }: Props) {
  return (
    <div className={cx('stat-tile', `stat-tile--${tone}`, score && 'stat-tile--score', quiet && 'stat-tile--quiet')}>
      <span className={score || big ? 'type-big' : 'type-t3'}>{value}</span>
      <span className="stat-tile__caption type-caption">{caption}</span>
    </div>
  )
}
