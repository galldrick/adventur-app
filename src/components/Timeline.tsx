import type { IconName } from './Icon'
import { cx } from './cx'
import { IconTile } from './IconTile'
import { ProgressBar } from './ProgressBar'
import './Timeline.css'

export type TimelineItem = { icon: IconName; title: string; sub: string; done?: boolean
  tone?: 'mint' | 'butter'
  progress?: { value: number; max: number }
}

export function Timeline({ items, compact, airy }: {
  items: TimelineItem[]
  /** Slightly closer together. */
  compact?: boolean
  /** A little more air between the two lines of an item. */
  airy?: boolean
}) {
  return (
    <ol className={cx('timeline', compact && 'timeline--compact', airy && 'timeline--airy')}>
      {items.map(({ icon, title, sub, done, tone, progress }) => (
        <li key={title} className="timeline__item">
          <IconTile icon={icon} size={32} tone={tone ?? (done ? 'yellow' : 'soft')} shape="round" />
          <div className="timeline__text">
            <span className="type-label">{title}</span>
            <span className="timeline__sub type-caption">{sub}</span>
            {progress && (
              <span className="timeline__progress"><ProgressBar {...progress} height={6} fill="ink" label={sub} /></span>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
