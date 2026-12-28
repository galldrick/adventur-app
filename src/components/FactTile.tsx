import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './FactTile.css'

type Props = { icon: IconName; caption?: string; value: string; highlight?: boolean }

export function FactTile({ icon, caption, value, highlight }: Props) {
  return (
    <div className={cx('fact-tile', highlight && 'fact-tile--highlight')}>
      <Icon name={icon} />
      {caption && <span className="fact-tile__caption type-caption">{caption}</span>}
      <span className="type-label">{value}</span>
    </div>
  )
}
