import './DayStep.css'

/** A numbered moment on the day, three to a row. */
export function DayStep({ step, text }: { step: number; text: string }) {
  return (
    <div className="day-step">
      <span className="type-t3">{step}</span>
      <span className="type-label">{text}</span>
    </div>
  )
}
