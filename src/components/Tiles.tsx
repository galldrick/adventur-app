import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import { CheckBadge, IconTile } from './IconTile'
import './Tiles.css'

/** A small choice, ink when picked, e.g. "This weekend" or "££". */
export function ChoiceTile({ title, sub, symbol, selected, onSelect }: {
  title: string; sub?: string
  /** Large text above the title. */
  symbol?: string
  selected: boolean; onSelect: () => void
}) {
  return (
    <button
      type="button"
      className={cx('choice-tile', selected && 'choice-tile--selected')}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {symbol && <span className="choice-tile__accent type-t3">{symbol}</span>}
      <span className="type-label">{title}</span>
      {sub && <span className="choice-tile__sub type-caption">{sub}</span>}
    </button>
  )
}

/** A large answer with something on the right, e.g. "7–15". */
export function BigOption({ title, sub, aside, selected, onSelect }: {
  title: string; sub: string; aside: ReactNode; selected: boolean; onSelect: () => void
}) {
  return (
    <button
      type="button"
      className={cx('big-option', selected && 'big-option--selected')}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="big-option__text">
        <span className="type-big">{title}</span>
        <span className="big-option__sub type-label">{sub}</span>
      </span>
      {aside}
      {selected && <CheckBadge />}
    </button>
  )
}

/** An icon on the left with a caption and value, two to a row. */
export function InfoTile({ icon, caption, value }: { icon: IconName; caption: string; value: string }) {
  return (
    <div className="info-tile">
      <IconTile icon={icon} size={36} iconSize={16} tone="butter" />
      <span className="info-tile__text">
        <span className="info-tile__caption type-caption">{caption}</span>
        <span className="type-label">{value}</span>
      </span>
    </div>
  )
}

/** A numbered step, three to a row. */
export function StepTile({ step, title, text }: { step: number; title: string; text: string }) {
  return (
    <div className="step-tile">
      <span className="step-tile__number type-label">{step}</span>
      <span className="type-label">{title}</span>
      <span className="step-tile__text type-caption">{text}</span>
    </div>
  )
}

/** An icon, a title and a line of help. Tappable. */
export function ActionTile({ icon, title, sub, onClick }: {
  icon: IconName; title: string; sub: string; onClick: () => void
}) {
  return (
    <button type="button" className="action-tile" onClick={onClick}>
      <Icon name={icon} />
      <span className="type-headline">{title}</span>
      <span className="action-tile__sub type-caption">{sub}</span>
    </button>
  )
}

/** A small note with an icon. */
export function Note({ icon, strong, onDark, onClick, children }: {
  icon: IconName; strong?: boolean; onDark?: boolean; onClick?: () => void; children: ReactNode
}) {
  const className = cx('note', onDark && 'note--on-dark', strong ? 'type-label' : 'type-caption')
  const content = <><Icon name={icon} size={16} /><span>{children}</span></>
  return onClick
    ? <button type="button" className={className} onClick={onClick}>{content}</button>
    : <p className={className}>{content}</p>
}

/** A line of text that works as a button. */
export function TextButton({ quiet, onClick, children }: {
  quiet?: boolean; onClick: () => void; children: ReactNode
}) {
  return (
    <button type="button" className={cx('text-button', quiet && 'text-button--quiet')} onClick={onClick}>
      {children}
    </button>
  )
}
