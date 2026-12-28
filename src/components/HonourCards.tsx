import { Avatar } from './Avatar'
import { Icon, type IconName } from './Icon'
import { IconTile } from './IconTile'
import { Pill } from './Pill'
import { Toggle } from './Toggle'
import './HonourCards.css'

/** Who the day is for. The name can be typed over. */
export function HonourName({ name, onChange }: { name: string; onChange: (name: string) => void }) {
  return (
    <label className="honour-name">
      <Avatar text={name.trim().charAt(0).toUpperCase()} tone="ink" size={48} />
      <span className="honour-name__text">
        <span className="honour-name__label type-caption">Their name</span>
        <input
          className="honour-name__input"
          value={name}
          autoComplete="off"
          autoCorrect="off"
          maxLength={20}
          onChange={(e) => onChange(e.target.value)}
        />
      </span>
      <Pill variant="mint">Goes free</Pill>
    </label>
  )
}

/** The dark card for keeping the day secret, with what that means. */
export function SurpriseCard({ title, sub, on, onChange, facts }: {
  title: string; sub: string; on: boolean; onChange: (on: boolean) => void
  facts: { icon: IconName; text: string }[]
}) {
  return (
    <div className="surprise-card">
      <div className="surprise-card__top">
        <IconTile icon="gift" tone="dark" />
        <span className="surprise-card__text">
          <span className="type-headline">{title}</span>
          {/* TODO(decision): nothing is written for when the surprise is off, so these hide */}
          {on && <span className="surprise-card__sub type-caption">{sub}</span>}
        </span>
        <Toggle on={on} onChange={onChange} label={title} />
      </div>
      {on && (
        <div className="surprise-card__facts">
          {facts.map(({ icon, text }) => (
            <div key={text} className="surprise-card__fact">
              <Icon name={icon} size={16} />
              <span className="surprise-card__fact-text type-caption">{text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
