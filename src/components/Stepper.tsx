import { cx } from './cx'
import { IconTile } from './IconTile'
import './Stepper.css'

type Props = {
  label: string
  unit: string
  value: number
  min: number
  max: number
  /** The taller version with a larger number, on "Step 1". */
  big?: boolean
  onChange: (value: number) => void
}

export function Stepper({ label, unit, value, min, max, big, onChange }: Props) {
  const move = (by: number) => onChange(Math.min(max, Math.max(min, value + by)))
  return (
    <div className={cx('stepper', big && 'stepper--big')}>
      <div className="stepper__text">
        <span className="stepper__label type-caption">{label}</span>
        <span className="stepper__value" aria-live="polite">
          <span className={big ? 'type-big' : 'type-t2'}>{value}</span>
          <span className="stepper__unit type-callout">{unit}</span>
        </span>
      </div>
      <IconTile icon="minus" size={48} shape="control" label="Fewer" onClick={() => move(-1)} />
      <IconTile icon="plus" size={48} shape="control" tone="ink" label="More" onClick={() => move(1)} />
    </div>
  )
}
