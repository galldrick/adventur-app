import type { ReactNode } from 'react'
import { cx } from './cx'
import './Glass.css'

type Props = { dark?: boolean; children: ReactNode; className?: string }

/** A see-through panel for information floating on a photo. */
export function Glass({ dark, className, children }: Props) {
  return <div className={cx('glass', 'glass--panel', dark && 'glass--dark', className)}>{children}</div>
}
