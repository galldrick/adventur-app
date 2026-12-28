import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Glass.css'
import './Pill.css'

type Props = {
  variant?: 'ink' | 'yellow' | 'butter' | 'soft' | 'mint' | 'white' | 'glass' | 'on-dark'
  icon?: IconName
  /** Makes the pill a button, e.g. "Nudge". */
  onClick?: () => void
  children: ReactNode
}

export function Pill({ variant = 'soft', icon, onClick, children }: Props) {
  const className = cx(
    'pill',
    variant === 'glass' ? 'glass' : `pill--${variant}`,
    icon && 'pill--with-icon',
  )
  const content = (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </>
  )
  return onClick ? (
    <button type="button" className={className} onClick={onClick}>{content}</button>
  ) : (
    <span className={className}>{content}</span>
  )
}
