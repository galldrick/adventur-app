import { cx } from './cx'
import './Glass.css'
import './Dates.css'

/** One date to pick. Dots show availability; with none lit the date can't be picked. */
export function DateTile({ weekday, day, free, label, selected, onSelect }: {
  weekday: string; day: string; free: 0 | 1 | 2; label: string; selected: boolean; onSelect: () => void
}) {
  return (
    <button
      type="button"
      className={cx('date-tile', selected && 'date-tile--selected')}
      aria-label={label}
      aria-pressed={selected}
      disabled={free === 0}
      onClick={onSelect}
    >
      <span className="date-tile__weekday type-caption">{weekday}</span>
      <span className="type-t3">{day}</span>
      <span className="date-tile__dots">
        {[1, 2].map((dot) => (
          <span key={dot} className={cx('date-tile__dot', dot <= free && 'date-tile__dot--free')} />
        ))}
      </span>
    </button>
  )
}

/** The see-through date on a ticket photo. */
export function DateTag({ weekday, day, month }: { weekday: string; day: string; month: string }) {
  return (
    <div className="date-tag glass">
      <span className="type-label">{weekday.toUpperCase()}</span>
      <span className="type-t2">{day}</span>
      <span className="type-label">{month.toUpperCase()}</span>
    </div>
  )
}
