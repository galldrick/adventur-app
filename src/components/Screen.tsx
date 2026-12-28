import type { ReactNode } from 'react'
import { cx } from './cx'
import { NavBar, type NavTab } from './NavBar'
import { StatusBar } from './StatusBar'
import './Screen.css'

type Props = {
  /** The tab bar, with this tab highlighted. */
  tab?: NavTab
  /** Stays at the bottom, usually an ActionBar. */
  footer?: ReactNode
  /** A full-width photo behind the status bar. */
  hero?: ReactNode
  surface?: 'white' | 'yellow' | 'ink'
  /** Sits behind everything, e.g. confetti. */
  backdrop?: ReactNode
  /** 40 between sections instead of 24. */
  calm?: boolean
  /** 16 between sections, used during the game. */
  snug?: boolean
  children: ReactNode
}

/** The layout every screen shares: status bar, scrolling content, then buttons or tabs. */
export function Screen({ tab, footer, hero, surface = 'white', backdrop, calm, snug, children }: Props) {
  return (
    <div className={cx('screen', `screen--${surface}`)}>
      {backdrop}
      <div className={cx('screen__scroll', tab && 'screen__scroll--with-tabs')}>
        {hero ?? <StatusBar tone={surface === 'ink' ? 'light' : 'dark'} />}
        <main className={cx('screen__content', calm && 'screen__content--calm', snug && 'screen__content--snug')}>{children}</main>
      </div>
      {footer}
      {tab && <div className="screen__tabs"><NavBar active={tab} /></div>}
    </div>
  )
}

/** A screen title with a line of explanation. */
export function Heading({ title, text, overline, centre }: {
  title: ReactNode; text?: ReactNode; overline?: ReactNode; centre?: boolean
}) {
  return (
    <div className={cx('heading', centre && 'heading--centre')}>
      {overline && <span className="heading__overline type-caption">{overline}</span>}
      <h1 className="type-t2">{title}</h1>
      {text && <p className="heading__text type-callout">{text}</p>}
    </div>
  )
}

/** A plain paragraph. */
export const BodyText = ({ children }: { children: ReactNode }) => <p className="body-text type-callout">{children}</p>

/** A section heading, with an optional value or link on the right. */
export function Section({ title, aside, tight, children }: {
  title: string; aside?: ReactNode
  /** 12 below the title instead of 16, as in sheets. */
  tight?: boolean
  children: ReactNode
}) {
  return (
    <section className={cx('section', tight && 'section--tight')}>
      <div className="section__top">
        <h2 className="type-headline">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

/** Items that sit 8 apart: `row` wraps onto new lines. */
export function Group({ row, children }: { row?: boolean; children: ReactNode }) {
  return <div className={cx('group', row && 'group--row')}>{children}</div>
}
