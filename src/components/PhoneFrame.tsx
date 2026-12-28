import {
  createContext, useCallback, useLayoutEffect, useRef, useState, type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLongPress } from './useLongPress'
import './PhoneFrame.css'

/** Where sheets are drawn, so they cover the phone and not the whole browser window. */
export const OverlayContext = createContext<HTMLElement | null>(null)

/** The status bar and title area. Holding it opens the prototype menu. */
const HOLD_AREA = 100

/** Full screen on a phone; a centred 393 × 852 phone shape on anything wider. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<HTMLElement | null>(null)
  const frame = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Every screen opens at the top
  useLayoutEffect(() => {
    screen.current?.scrollTo(0, 0)
  }, [pathname])

  const openMenu = useCallback(() => {
    if (pathname !== '/proto') navigate('/proto')
  }, [navigate, pathname])
  useLongPress(frame, HOLD_AREA, openMenu)

  return (
    <OverlayContext value={overlay}>
      <div ref={frame} className="phone-frame">
        <div ref={screen} className="phone-frame__screen">{children}</div>
        <div ref={setOverlay} />
      </div>
    </OverlayContext>
  )
}
