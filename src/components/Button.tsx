import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Button.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `on-dark` is the soft button on dark screens. */
  variant?: 'primary' | 'dark' | 'soft' | 'white' | 'ghost' | 'on-dark'
  icon?: IconName
}

export function Button({ variant = 'primary', icon, className, children, ...rest }: Props) {
  return (
    <button type="button" className={cx('button', `button--${variant}`, className)} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  )
}

export function ButtonRow({ children }: { children: ReactNode }) {
  return <div className="button-row">{children}</div>
}
