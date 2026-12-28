import type { ReactNode } from 'react'
import { cx } from './cx'
import { HeartButton } from './HeartButton'
import { Icon, type IconName } from './Icon'
import { CheckBadge } from './IconTile'
import type { PhotoName } from './images'
import { Pill } from './Pill'
import { PriceHighlight } from './PriceHighlight'
import { Thumb } from './Thumb'
import './Glass.css'
import './ExperienceCards.css'

type Saving = { saved: boolean; onSave: () => void; onOpen: () => void }

/** A search result: photo on the left, match, price and availability on the right. */
export function ResultCard({ photo, match, title, sub, price, free, saved, onSave, onOpen }: Saving & {
  photo?: PhotoName; match: number; title: string; sub: string; price: string; free: string
}) {
  return (
    <article className="result-card">
      <button type="button" className="card-link" aria-label={title} onClick={onOpen} />
      <Thumb photo={photo} width={120} height={140}>
        <span className="photo-corner"><HeartButton saved={saved} onToggle={onSave} /></span>
      </Thumb>
      <div className="result-card__text">
        <Pill variant="butter">{match}% match</Pill>
        <h2 className="type-headline">{title}</h2>
        <span className="result-card__sub type-caption">{sub}</span>
        <PriceHighlight amount={price} />
        <Pill variant="mint" icon="check">{free}</Pill>
      </div>
    </article>
  )
}

/** A photo with the name and price underneath, used on Saved. */
export function SavedCard({ photo, title, price, saved, onSave, onOpen }: Saving & {
  photo?: PhotoName; title: string; price: string
}) {
  return (
    <article className="saved-card">
      <button type="button" className="card-link" aria-label={title} onClick={onOpen} />
      <Thumb photo={photo} height={200} rounded={16}>
        <span className="photo-corner"><HeartButton saved={saved} onToggle={onSave} /></span>
      </Thumb>
      <h2 className="type-headline">{title}</h2>
      <PriceHighlight amount={price} small />
    </article>
  )
}

/** A photo you can pick, with its name on a label. */
export function PhotoOption({ photo, icon, label, selected, onSelect }: {
  photo?: PhotoName; icon: IconName; label: string; selected: boolean; onSelect: () => void
}) {
  return (
    <button type="button" className="photo-option" aria-pressed={selected} onClick={onSelect}>
      <Thumb photo={photo} height={200} rounded={16}>
        {selected && <span className="photo-corner"><CheckBadge size={28} /></span>}
        <span className={cx('photo-option__label', selected ? 'photo-option__label--selected' : 'glass')}>
          <Icon name={icon} size={16} />
          {label}
        </span>
      </Thumb>
    </button>
  )
}

/** Two columns of equal cards. */
export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="card-grid">{children}</div>
}
