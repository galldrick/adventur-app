import { cx } from './cx'
import './ProgressBar.css'

type Props = {
  value: number
  max?: number
  height?: 4 | 6 | 8 | 10
  fill?: 'yellow' | 'ink' | 'white'
  track?: 'soft' | 'white' | 'dark' | 'deep'
  label?: string
}

export function ProgressBar({
  value, max = 100, height = 6, fill = 'yellow', track = 'soft', label,
}: Props) {
  return (
    <div
      className={cx('progress-bar', `progress-bar--track-${track}`)}
      style={{ height }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div
        className={cx('progress-bar__fill', `progress-bar__fill--${fill}`)}
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  )
}
