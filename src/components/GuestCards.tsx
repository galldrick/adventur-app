import type { ReactNode } from 'react'
import { Avatar, AvatarStack } from './Avatar'
import { Button } from './Button'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import { IconTile } from './IconTile'
import type { PhotoName } from './images'
import { Logo } from './Logo'
import { Pill } from './Pill'
import { ProgressBar } from './ProgressBar'
import { Ring } from './Ring'
import './Glass.css'
import './GuestCards.css'

/** Adventur's name on top of a photo, for web pages. */
export function BrandTag() {
  return <span className="brand-tag glass type-label"><Logo size={20} /> adventur</span>
}

/** Who invited you, and to what. */
export function InviteHeading({ photo, from, title, badge }: {
  photo: PhotoName; from: string; title: string; badge: string
}) {
  return (
    <div className="invite-heading">
      <Avatar photo={photo} />
      <div className="invite-heading__text">
        <span className="invite-heading__from type-caption">{from}</span>
        <h1 className="type-t3">{title}</h1>
      </div>
      <Pill variant="mint">{badge}</Pill>
    </div>
  )
}

/** How many have paid, as a bar with something on the left. */
export function GroupProgress({ lead, paid, of, card }: {
  lead: ReactNode; paid: number; of: number
  /** On its own white card. */
  card?: boolean
}) {
  const text = `${paid} of ${of} paid`
  return (
    <div className={cx('group-progress', card && 'group-progress--card')}>
      <div className="group-progress__top">
        {lead}
        <span className="group-progress__count type-label">{text}</span>
      </div>
      <ProgressBar value={paid} max={of} height={8} fill="ink" label={text} />
    </div>
  )
}

/** The organiser, with some of the friends already in. */
export function OrganiserCard({ photo, title, sub, friends }: {
  photo: PhotoName; title: string; sub: string; friends: PhotoName[]
}) {
  return (
    <div className="organiser-card">
      <Avatar photo={photo} />
      <span className="organiser-card__text">
        <span className="type-headline">{title}</span>
        <span className="organiser-card__sub type-caption">{sub}</span>
      </span>
      <AvatarStack photos={friends} size={28} />
    </div>
  )
}

/** The optional nudge towards the app after paying on the web. */
export function GetAppCard({ onGet }: { onGet: () => void }) {
  return (
    <div className="get-app">
      <div className="get-app__top">
        <Logo size={44} />
        <span className="get-app__text">
          <span className="type-headline">Get the app (optional)</span>
          <span className="get-app__sub type-caption">Countdown, live scores, photos</span>
        </span>
      </div>
      <div className="get-app__button"><Button onClick={onGet}>Get Adventur</Button></div>
    </div>
  )
}

/** The ring closing around a tick once you've paid. */
export function YoureInRing({ paid, of }: { paid: number; of: number }) {
  const text = `${paid} of ${of} paid`
  return (
    <div className="youre-in-ring">
      <Ring value={paid} max={of} size={180} label={text}>
        <IconTile icon="check" size={96} tone="ink-yellow" shape="round" />
      </Ring>
      <span className="youre-in-ring__badge"><Pill variant="yellow">{text}</Pill></span>
    </div>
  )
}

/** Reasons to make an account. */
export function PerksCard({ title, perks }: { title: string; perks: { icon: IconName; text: string }[] }) {
  return (
    <section className="perks">
      <h2 className="type-headline">{title}</h2>
      <div className="perks__row">
        {perks.map(({ icon, text }) => (
          <div key={text} className="perks__item type-label"><Icon name={icon} />{text}</div>
        ))}
      </div>
    </section>
  )
}

/** Days left, on glass over the booking photo. Opens the booking. */
export function CountdownCard({ days, text, photos, more, people, onOpen }: {
  days: number; text: string; photos: PhotoName[]; more: number; people: string; onOpen: () => void
}) {
  return (
    <button type="button" className="countdown glass" onClick={onOpen}>
      <span className="countdown__days">
        <span className="type-hero">{days}</span>
        <span className="type-headline">{days === 1 ? 'day' : 'days'} to go</span>
      </span>
      <span className="countdown__text type-label">{text}</span>
      <span className="countdown__people">
        <AvatarStack photos={photos} more={more} size={28} />
        <span className="countdown__text type-caption">{people}</span>
      </span>
    </button>
  )
}

/** Four hidden teams, until the draw. */
export function MysteryTeams({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mystery-teams">
      <div className="mystery-teams__row" aria-hidden>
        {[1, 2, 3, 4].map((team) => <span key={team} className="mystery-teams__team type-t2">?</span>)}
      </div>
      <span className="type-headline">{title}</span>
      <span className="mystery-teams__sub type-caption">{sub}</span>
    </div>
  )
}
