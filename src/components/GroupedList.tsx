import type { ReactNode } from 'react'
import { cx } from './cx'
import './GroupedList.css'

/** A titled soft card holding several ListRows. */
export function GroupedList({ title, wide, children }: {
  title?: string
  /** 16 between the icon and the words instead of 12. */
  wide?: boolean
  children: ReactNode
}) {
  return (
    <section className={cx('grouped-list', wide && 'grouped-list--wide')}>
      {title && <h2 className="grouped-list__title type-label">{title}</h2>}
      <div className="grouped-list__rows">{children}</div>
    </section>
  )
}
