import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Chip.css'

type Props = { active?: boolean; icon?: IconName; onClick?: () => void; children: ReactNode }

export function Chip({ active = false, icon, onClick, children }: Props) {
  return (
    <button
      type="button"
      className={cx('chip', active && 'chip--active', icon && 'chip--with-icon')}
      aria-pressed={active}
      onClick={onClick}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}

export function ChipRow({ children }: { children: ReactNode }) {
  return <div className="chip-row">{children}</div>
}
