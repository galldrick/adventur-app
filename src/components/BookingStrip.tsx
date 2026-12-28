import type { PhotoName } from './images'
import { ProgressBar } from './ProgressBar'
import { Thumb } from './Thumb'
import './BookingStrip.css'

/** The next booking, with who has paid so far. */
export function BookingStrip({ photo, title, when, paid, of, onClick }: {
  photo: PhotoName; title: string; when: string; paid: number; of: number; onClick: () => void
}) {
  return (
    <button type="button" className="booking-strip" onClick={onClick}>
      <Thumb photo={photo} width={64} height={64} />
      <span className="booking-strip__text">
        <span className="booking-strip__top type-label">
          <span>{title}</span>
          <span className="booking-strip__when">{when}</span>
        </span>
        <ProgressBar value={paid} max={of} track="dark" label="Paid so far" />
        <span className="booking-strip__paid type-caption">{paid} of {of} paid</span>
      </span>
    </button>
  )
}
