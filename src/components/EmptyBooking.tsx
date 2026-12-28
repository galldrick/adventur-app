import { photoUrl } from './images'
import './EmptyBooking.css'

/** A faint booking card for the empty state. */
export function EmptyBooking() {
  return (
    <div className="empty-booking">
      <img className="empty-booking__photo" src={photoUrl('run')} alt="" />
      <span className="empty-booking__line" />
      <span className="empty-booking__line empty-booking__line--short" />
    </div>
  )
}
