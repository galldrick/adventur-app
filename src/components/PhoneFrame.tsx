import { createContext, useState, type ReactNode } from 'react'
import './PhoneFrame.css'

/** Where sheets are drawn, so they cover the phone and not the whole browser window. */
export const OverlayContext = createContext<HTMLElement | null>(null)

/** Full screen on a phone; a centred 393 × 852 phone shape on anything wider. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<HTMLElement | null>(null)
  return (
    <OverlayContext value={overlay}>
      <div className="phone-frame">
        <div className="phone-frame__screen">{children}</div>
        <div ref={setOverlay} />
      </div>
    </OverlayContext>
  )
}
