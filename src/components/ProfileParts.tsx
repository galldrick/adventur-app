import type { ReactNode } from 'react'
import { CollageItem, Collage } from './Collage'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import { IconTile } from './IconTile'
import { photoUrl, type PhotoName } from './images'
import { Logo } from './Logo'
import { Pill } from './Pill'
import { Thumb } from './Thumb'
import './ProfileParts.css'

/** Your photo in a yellow ring, and your name. Opens Edit profile. */
export function ProfileTop({ photo, name, sub, onOpen }: {
  photo: string; name: string; sub?: string; onOpen: () => void
}) {
  return (
    <button type="button" className="profile-top" aria-label="Edit profile" onClick={onOpen}>
      <span className="profile-top__ring"><img src={photo} alt="" /></span>
      <span className="profile-top__text">
        <span className="type-t3">{name}</span>
        {sub && <span className="profile-top__sub type-caption">{sub}</span>}
      </span>
    </button>
  )
}

/** A booking on an ink card with an arrow. */
export function InkLink({ photo, size, overline, title, sub, accent, onClick }: {
  photo: PhotoName; size: 56 | 64; overline?: string; title: string; sub?: string
  /** A yellow last line. */
  accent?: string
  onClick: () => void
}) {
  return (
    <button type="button" className="ink-link" onClick={onClick}>
      <Thumb photo={photo} width={size} height={size} />
      <span className="ink-link__text">
        {overline && <span className="ink-link__quiet type-caption">{overline}</span>}
        <span className="type-headline">{title}</span>
        {sub && <span className="ink-link__quiet type-caption">{sub}</span>}
        {accent && <span className="ink-link__accent type-label">{accent}</span>}
      </span>
      <Icon name="next" />
    </button>
  )
}

export function NamedPhoto({ photo, name }: { photo: PhotoName; name: string }) {
  return (
    <div className="named-photo">
      <img src={photoUrl(photo)} alt="" />
      <Pill variant="glass">{name}</Pill>
    </div>
  )
}

/** Opens the phone's real photo picker. The photo stays on the phone. */
export function PhotoEdit({ photo, onPick, children }: {
  photo: string; onPick: (file: File) => void; children: ReactNode
}) {
  return (
    <label className="photo-edit">
      <span className="photo-edit__photo">
        <img src={photo} alt="" />
        <span className="photo-edit__badge"><IconTile icon="camera" tone="yellow" shape="round" /></span>
      </span>
      <span className="type-label">{children}</span>
      <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onPick(e.target.files[0])} />
    </label>
  )
}

type Card = { label: string; number: string; name: string }

/** Two bank cards, with the default one in front. */
export function CardStack({ front, back }: { front: Card; back: Card }) {
  const card = ({ label, number, name }: Card, ink?: boolean) => (
    <div className={cx('stack-card', ink && 'stack-card--ink')}>
      <span className="stack-card__top type-label">{label}<span className="stack-card__chip" /></span>
      <span className="type-t3">{number}</span>
      <span className="stack-card__name type-caption">{name}</span>
    </div>
  )
  return (
    <Collage height={230}>
      <CollageItem x={45} y={19.3} tilt={-4}>{card(back)}</CollageItem>
      <CollageItem x={15.7} y={67.7} tilt={3}>{card(front, true)}</CollageItem>
    </Collage>
  )
}

export function PromiseNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="promise-note">
      <Logo size={36} />
      <span className="promise-note__text">
        <span className="type-label">{title}</span>
        <span className="type-caption">{text}</span>
      </span>
    </div>
  )
}

export function TopicTile({ icon, title, onClick }: { icon: IconName; title: string; onClick: () => void }) {
  return (
    <button type="button" className="topic-tile" onClick={onClick}>
      <IconTile icon={icon} tone="butter" />
      <span className="type-headline">{title}</span>
    </button>
  )
}

/** Small and explained, as in Figma. */
export function DeleteAccount({ text, blocked, onDelete }: { text?: string; blocked: boolean; onDelete: () => void }) {
  return (
    <div className="delete-account">
      <button type="button" className="type-label" disabled={blocked} onClick={onDelete}>Delete account</button>
      {text && <span className="delete-account__text type-caption">{text}</span>}
    </div>
  )
}

export const VersionLine = ({ children }: { children: ReactNode }) => <p className="version-line type-caption">{children}</p>
