import { cx } from './cx'
import './Segments.css'

type Props = { step: number; total: number; tone?: 'ink' | 'forest' }

/** The step bar: `step` of `total` filled in. Also used for password strength (forest). */
export function Segments({ step, total, tone = 'ink' }: Props) {
  return (
    <div className="segments" role="img" aria-label={`${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cx('segments__part', i < step && `segments__part--${tone}`)} />
      ))}
    </div>
  )
}
