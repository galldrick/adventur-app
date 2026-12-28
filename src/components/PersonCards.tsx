import { Avatar } from './Avatar'
import { Field } from './Field'
import { Icon } from './Icon'
import { IconTile } from './IconTile'
import type { PhotoName } from './images'
import { Pill } from './Pill'
import './PersonCards.css'

/** Someone added to the group. */
export function PersonCard({ photo, name, email }: { photo: PhotoName; name: string; email: string }) {
  return (
    <div className="person-card">
      <Avatar photo={photo} />
      <span className="person-card__text">
        <span className="type-headline">{name}</span>
        <span className="person-card__email type-caption">{email}</span>
      </span>
      <span className="person-card__tick"><IconTile icon="check" size={24} tone="mint" shape="round" /></span>
    </div>
  )
}

/** Adds the next person. Pressing return on the email adds them to the list. */
export function PersonForm({ name, email, onName, onEmail, onAdd }: {
  name: string; email: string
  onName: (name: string) => void; onEmail: (email: string) => void; onAdd: () => void
}) {
  return (
    <form className="person-form" onSubmit={(e) => { e.preventDefault(); onAdd() }}>
      <Field label="Name" value={name} autoComplete="off" onChange={(e) => onName(e.target.value)} />
      <Field
        label="Email" value={email} inputMode="email" autoCapitalize="off" autoCorrect="off"
        autoComplete="off" spellCheck={false} onChange={(e) => onEmail(e.target.value)}
      />
      {/* Lets the keyboard's return key add the person */}
      <button type="submit" hidden />
    </form>
  )
}

/** The guest of honour, large on ink. */
export function HonourCard({ name, badge }: { name: string; badge: string }) {
  return (
    <div className="honour-card">
      <span className="honour-card__avatar type-big">
        {name.trim().charAt(0).toUpperCase()}
        {/* TODO(decision): adding a photo has no design, so the camera is only drawn */}
        <span className="honour-card__camera"><Icon name="camera" size={16} /></span>
      </span>
      <span className="honour-card__name type-t2">{name}</span>
      <span className="honour-card__badge"><Pill variant="on-dark">{badge}</Pill></span>
    </div>
  )
}
