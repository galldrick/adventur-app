import type { IconName } from './Icon'
import { IconTile } from './IconTile'
import './Timeline.css'

export type TimelineItem = { icon: IconName; title: string; sub: string; done?: boolean }

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map(({ icon, title, sub, done }) => (
        <li key={title} className="timeline__item">
          <IconTile icon={icon} size={32} tone={done ? 'yellow' : 'soft'} shape="round" />
          <div className="timeline__text">
            <span className="type-label">{title}</span>
            <span className="timeline__sub type-caption">{sub}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}
