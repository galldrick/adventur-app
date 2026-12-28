import type { ReactNode } from 'react'
import './GroupedList.css'

/** A titled soft card holding several ListRows. */
export function GroupedList({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="grouped-list">
      {title && <h2 className="grouped-list__title type-label">{title}</h2>}
      <div className="grouped-list__rows">{children}</div>
    </section>
  )
}
