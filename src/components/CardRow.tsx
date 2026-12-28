import type { ReactNode } from 'react'
import './CardRow.css'

/** Puts cards side by side at the same width and height. */
export function CardRow({ children }: { children: ReactNode }) {
  return <div className="card-row">{children}</div>
}
