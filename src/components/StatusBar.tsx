import { cx } from './cx'
import './StatusBar.css'

type Props = {
  /** `dark` text for light screens, `light` text for photos and dark screens. */
  tone?: 'dark' | 'light'
  /** Floats over a photo instead of taking up space. */
  overlay?: boolean
}

export function StatusBar({ tone = 'dark', overlay }: Props) {
  return (
    <div className={cx('status-bar', `status-bar--${tone}`, overlay && 'status-bar--overlay')} aria-hidden>
      <div className="status-bar__content">
        <span>9:41</span>
        <span className="status-bar__battery" />
      </div>
    </div>
  )
}
