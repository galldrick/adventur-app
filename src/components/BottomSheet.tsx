import { useContext, useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from './cx'
import { OverlayContext } from './PhoneFrame'
import './BottomSheet.css'

type Props = {
  title?: string
  /** Names the sheet for screen readers when there's no visible title. */
  label?: string
  /** `dark` is the floating version used over the live game. */
  tone?: 'light' | 'dark'
  onClose: () => void
  children: ReactNode
}

/** Slides up over the whole phone. Tap outside it, or press Escape, to close. */
export function BottomSheet({ title, label, tone = 'light', onClose, children }: Props) {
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
      <div ref={sheet} className="sheet" role="dialog" aria-modal aria-label={title ?? label} tabIndex={-1}>
        {tone === 'light' && <span className="sheet__handle" />}
        {title && <h2 className="type-t3">{title}</h2>}
        {children}
      </div>
    </div>,
    overlay,
  )
}
