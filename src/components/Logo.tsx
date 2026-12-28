import type { CSSProperties } from 'react'
import { cx } from './cx'
import './Logo.css'

/** The yellow "a" tile, or an ink one on yellow. */
export function Logo({ size = 32, dark }: { size?: 20 | 32 | 36 | 44 | 96; dark?: boolean }) {
  return <span className={cx('logo', dark && 'logo--dark')} style={{ '--logo-size': `${size}px` } as CSSProperties}>a</span>
}
