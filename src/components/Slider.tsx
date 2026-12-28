import type { CSSProperties } from 'react'
import { cx } from './cx'
import './Slider.css'

type OneProps = {
  /** Where the knob sits, 0 to 1. */
  position: number
  onMove: (position: number) => void
  label: string
  valueText: string
}

const STEPS = 100

function Knob({ position, onMove, label, valueText }: OneProps) {
  return (
    <input
      type="range"
      className="slider__input"
      min={0}
      max={STEPS}
      value={Math.round(position * STEPS)}
      aria-label={label}
      aria-valuetext={valueText}
      onChange={(e) => onMove(Number(e.target.value) / STEPS)}
    />
  )
}

const vars = (from: number, to: number) => ({ '--from': from, '--to': to }) as CSSProperties

/** One yellow knob. */
export function Slider(props: OneProps) {
  return (
    <div className="slider slider--single" style={vars(0, props.position)}>
      <Knob {...props} />
    </div>
  )
}

/** Two white knobs, for a lowest and highest value. */
export function RangeSlider({ low, high }: { low: OneProps; high: OneProps }) {
  return (
    <div className={cx('slider', 'slider--range')} style={vars(low.position, high.position)}>
      <Knob {...low} />
      <Knob {...high} />
    </div>
  )
}

/** How many days out there are at each price. */
export function Histogram({ bars, from, to }: { bars: number[]; from: number; to: number }) {
  return (
    <div className="histogram" aria-hidden>
      {bars.map((height, i) => {
        const middle = (i + 0.5) / bars.length
        return (
          <span
            key={i}
            className={cx('histogram__bar', middle >= from && middle <= to && 'histogram__bar--on')}
            style={{ height }}
          />
        )
      })}
    </div>
  )
}
