import './Toggle.css'

type Props = { on: boolean; onChange?: (on: boolean) => void; label: string }

export function Toggle({ on, onChange, label }: Props) {
  return (
    <button
      type="button"
      role="switch"
      className="toggle"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange?.(!on)}
    >
      <span className="toggle__knob" />
    </button>
  )
}
