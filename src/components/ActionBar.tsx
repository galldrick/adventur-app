import type { ReactNode } from 'react'
import { cx } from './cx'
import './ActionBar.css'

type Props = {
  surface?: 'white' | 'ink' | 'none'
  /** The line above the button, e.g. "You pay today" and "£120". */
  summary?: { label: string; value: string }
  children: ReactNode
}

/** The button area fixed to the bottom of a screen. */
export function ActionBar({ surface = 'white', summary, children }: Props) {
  return (
    <div className={cx('action-bar', `action-bar--${surface}`)}>
      {summary && (
        <div className="action-bar__summary">
          <span className="type-callout">{summary.label}</span>
          <span className="type-headline">{summary.value}</span>
        </div>
      )}
      {children}
    </div>
  )
}
