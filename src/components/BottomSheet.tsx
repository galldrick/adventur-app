import { useContext, useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from './cx'
import { IconTile } from './IconTile'
import { OverlayContext } from './PhoneFrame'
import { StatusBar } from './StatusBar'
import './BottomSheet.css'

type Props = {
  title?: string
  /** Names the sheet for screen readers when there's no visible title. */
  label?: string
  /** `dark` is the floating version used over the live game. */
  tone?: 'light' | 'dark'
  /** Sits 8 in from the edges with no handle, like Apple Pay. */
  floating?: boolean
  /** 24 instead of 32 below the buttons. */
  tight?: boolean
  /** Puts a close cross next to the title. */
  closeButton?: boolean
  /** Shown above a dark sheet, e.g. what's being shared. Tapping around it still closes. */
  stage?: ReactNode
  onClose: () => void
  children: ReactNode
}

/** Slides up over the whole phone. Tap outside it, or press Escape, to close. */
export function BottomSheet({ title, label, tone = 'light', floating, tight, closeButton, stage, onClose, children }: Props) {
  const overlay = useContext(OverlayContext)
  const sheet = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    if (!overlay) return
    const before = document.activeElement as HTMLElement | null
    sheet.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close.current()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      before?.focus({ preventScroll: true })
    }
  }, [overlay])

  if (!overlay) return null
  return createPortal(
    <div className={cx('sheet-layer', tone === 'dark' && 'sheet-layer--dark')}>
      <div className="sheet-layer__scrim" onClick={onClose} />
      <StatusBar tone="light" overlay />
      {stage && <div className="sheet-layer__stage">{stage}</div>}
      <div ref={sheet} className={cx('sheet', tight && 'sheet--tight', floating && 'sheet--floating', !!stage && 'sheet--dock')} role="dialog" aria-modal aria-label={title ?? label} tabIndex={-1}>
        {tone === 'light' && !floating && <span className="sheet__handle" />}
        {title && (
          <div className="sheet__title">
            <h2 className="type-t3">{title}</h2>
            {closeButton && <IconTile icon="close" tone="soft" shape="control" label="Close" onClick={onClose} />}
          </div>
        )}
        {children}
      </div>
    </div>,
    overlay,
  )
}
