import { cx } from './cx'
import './StatTile.css'

type Props = {
  value: string | number
  caption: string
  tone?: 'soft' | 'butter' | 'yellow' | 'dark'
  /** The large live-score version, with the caption above the number. */
  score?: boolean
}

export function StatTile({ value, caption, tone = 'soft', score }: Props) {
  return (
    <div className={cx('stat-tile', `stat-tile--${tone}`, score && 'stat-tile--score')}>
      <span className={score ? 'type-big' : 'type-t3'}>{value}</span>
      <span className="stat-tile__caption type-caption">{caption}</span>
    </div>
  )
}
