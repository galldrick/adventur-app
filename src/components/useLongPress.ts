import { useEffect, type RefObject } from 'react'

const HOLD_MS = 700
const WOBBLE = 10

/** Calls `onHold` after a long press near the top of `area`, without blocking normal taps. */
export function useLongPress(area: RefObject<HTMLElement | null>, height: number, onHold: () => void) {
  useEffect(() => {
    const el = area.current
    if (!el) return
    let timer = 0
    let start = { x: 0, y: 0 }
    let held = false

    const cancel = () => window.clearTimeout(timer)
    const down = (e: PointerEvent) => {
      held = false
      if (e.clientY - el.getBoundingClientRect().top > height) return
      start = { x: e.clientX, y: e.clientY }
      timer = window.setTimeout(() => {
        held = true
        onHold()
      }, HOLD_MS)
    }
    const move = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > WOBBLE) cancel()
    }
    // Letting go after a long press shouldn't also tap whatever is underneath
    const click = (e: MouseEvent) => {
      if (!held) return
      held = false
      e.preventDefault()
      e.stopPropagation()
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', cancel)
    el.addEventListener('pointercancel', cancel)
    el.addEventListener('click', click, true)
    return () => {
      cancel()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', cancel)
      el.removeEventListener('pointercancel', cancel)
      el.removeEventListener('click', click, true)
    }
  }, [area, height, onHold])
}
