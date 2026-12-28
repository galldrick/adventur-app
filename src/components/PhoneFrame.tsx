import type { ReactNode } from 'react'
import './PhoneFrame.css'

/** Full screen on a phone; a centred 393 × 852 phone shape on anything wider. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone-frame">
      <div className="phone-frame__screen">{children}</div>
    </div>
  )
}
