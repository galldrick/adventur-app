import type { CSSProperties } from 'react'
import './Logo.css'

/** The yellow "a" tile. */
export function Logo({ size = 32 }: { size?: 32 | 36 | 96 }) {
  return <span className="logo" style={{ '--logo-size': `${size}px` } as CSSProperties}>a</span>
}
