import type { CSSProperties, ReactNode } from 'react'
import { Avatar } from './Avatar'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import { IconTile } from './IconTile'
import type { PhotoName } from './images'
import { Ring } from './Ring'
import { TeamPattern, TeamSticker } from './TeamPattern'
import './DayParts.css'

/** Figma repeats the four photos in this order wherever the whole group is shown. */
const order: PhotoName[] = ['champ', 'run', 'chips', 'flash']
const faceAt = (i: number) => order[i % order.length]

/** Two things at either end of a row. */
export const EndsRow = ({ children }: { children: ReactNode }) => <div className="ends-row">{children}</div>

export function ReadyCount({ label, ready, of }: { label: string; ready: number; of: number }) {
  return (
    <div className="ready-count">
      <span className="ready-count__label type-label">{label}</span>
      <h1 className="ready-count__line">
        <span className="ready-count__number type-hero">{ready}</span>
        <span className="type-t3">of {of} ready</span>
      </h1>
    </div>
  )
}

/** Everyone who has arrived, then a faded face for each person still to come. */
export function ReadyGrid({ names, waiting }: { names: string[]; waiting: number }) {
  return (
    <div className="ready-grid">
      {names.map((name, i) => (
        <div key={name} className="ready-grid__person type-caption">
          <span className="ready-grid__face">
            <Avatar photo={faceAt(i)} size={64} />
            <span className="ready-grid__tick"><Icon name="check" size={16} /></span>
          </span>
          {name}
        </div>
      ))}
      {Array.from({ length: waiting }, (_, i) => (
        <div key={i} className="ready-grid__person ready-grid__person--waiting type-caption">
          <span className="ready-grid__face"><Avatar photo={faceAt(names.length + i)} size={64} /></span>
          Waiting
        </div>
      ))}
    </div>
  )
}

/** The faces of everyone here, and an empty place that adds someone. */
export function FaceGrid({ count, onAdd }: { count: number; onAdd: () => void }) {
  return (
    <div className="face-grid">
      {Array.from({ length: count }, (_, i) => <Avatar key={i} photo={faceAt(i)} size={56} />)}
      <button type="button" className="face-grid__add" aria-label="Add someone" onClick={onAdd}>
        <Icon name="plus" />
      </button>
    </div>
  )
}

/** One of two equal answers, with an icon. */
export function AnswerCard({ icon, title, sub, highlight, tight, onClick }: {
  icon: IconName; title: string; sub: string; highlight?: boolean
  /** Closer together, with quieter small text. */
  tight?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={cx('answer-card', highlight && 'answer-card--highlight', tight && 'answer-card--tight')}
      onClick={onClick}
    >
      <IconTile icon={icon} tone={highlight ? 'ink-yellow' : 'white'} />
      <span className="type-headline">{title}</span>
      <span className="answer-card__sub type-caption">{sub}</span>
    </button>
  )
}

export function RulesCard({ title, rules }: { title: string; rules: { icon: IconName; text: string }[] }) {
  return (
    <div className="rules-card">
      <span className="rules-card__title type-label">{title}</span>
      <div className="rules-card__row">
        {rules.map(({ icon, text }) => (
          <div key={text} className="rules-card__rule type-label">
            <Icon name={icon} size={16} />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Where each face rests in Figma, and how far it flies while the teams are drawn. */
const flying: { photo: PhotoName; x: number; y: number; dx: number; dy: number; faded?: boolean }[] = [
  { photo: 'champ', x: 150, y: 20, dx: -110, dy: 90 },
  { photo: 'run', x: 60, y: 180, dx: 170, dy: -80, faded: true },
  { photo: 'chips', x: 260, y: 200, dx: -210, dy: -60 },
  { photo: 'flash', x: 140, y: 330, dx: 110, dy: -170, faded: true },
  { photo: 'champ', x: 20, y: 330, dx: 210, dy: -210 },
  { photo: 'run', x: 300, y: 330, dx: -230, dy: -120, faded: true },
  { photo: 'chips', x: 170, y: 180, dx: -120, dy: 110 },
]

/** Faces fly between the two teams. */
export function TeamShuffle() {
  return (
    <>
      <div className="shuffle" aria-hidden>
        <div className="shuffle__card shuffle__card--one" />
        <TeamPattern pattern="stripes" className="shuffle__card shuffle__card--two" />
        {flying.map(({ photo, x, y, dx, dy, faded }, i) => (
          <span
            key={i}
            className={cx('shuffle__face', faded && 'shuffle__face--faded')}
            style={{ left: x, top: y, '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${i * -170}ms` } as CSSProperties}
          >
            <Avatar photo={photo} size={64} ring="yellow" />
          </span>
        ))}
      </div>
      <div className="shuffle__spinner">
        <Ring value={60} size={48} thickness={7} track="var(--dark-2)" label="Drawing teams" />
      </div>
    </>
  )
}

export function TeamBanner({ photo, children }: { photo: PhotoName; children: ReactNode }) {
  return (
    <div className="team-banner">
      <Avatar photo={photo} size={32} />
      <h1 className="type-headline">{children}</h1>
    </div>
  )
}

export function TeamCard({ name, team, about, photos, sub }: {
  name: string; team: 1 | 2; about: string; photos: PhotoName[]; sub: string
}) {
  return (
    <section className="team-card">
      <TeamPattern pattern={team === 1 ? 'ink' : 'stripes'} className="team-card__top">
        <TeamSticker tone={team === 1 ? 'yellow' : 'ink'}>{name}</TeamSticker>
      </TeamPattern>
      <div className="team-card__body">
        <div className="ends-row">
          <span className="type-label">{about}</span>
          {/* TODO(decision): renaming a team isn't designed, so this is only a label for now */}
          <span className="team-card__rename type-label">Rename</span>
        </div>
        <div className="team-card__faces">
          {photos.map((photo, i) => <Avatar key={i} photo={photo} size={44} />)}
        </div>
        <span className="team-card__sub type-caption">{sub}</span>
      </div>
    </section>
  )
}
