import type { CSSProperties } from 'react'
import './Logo.css'

/** The yellow "a" tile. */
export function Logo({ size = 32 }: { size?: 20 | 32 | 36 | 44 | 96 }) {
  return <span className="logo" style={{ '--logo-size': `${size}px` } as CSSProperties}>a</span>
}
