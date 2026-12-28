import type { ReactNode } from 'react'
import { Avatar, AvatarStack } from './Avatar'
import { CardRow } from './CardRow'
import { cx } from './cx'
import { Icon } from './Icon'
import { CheckBadge, IconTile } from './IconTile'
import type { PhotoName } from './images'
import { Pill } from './Pill'
import { ProgressBar } from './ProgressBar'
import { StatTile } from './StatTile'
import { TeamPattern, TeamSticker } from './TeamPattern'
import { Thumb } from './Thumb'
import './GameParts.css'

type Scores = { one: number; two: number }

/** The team's name and where they are in the game. */
export function GameTop({ tile, title, children }: { tile?: boolean; title: string; children: ReactNode }) {
  return (
    <div className="game-top">
      {tile && <span className="game-top__tile" />}
      <h1 className="type-headline">{title}</h1>
      {children}
    </div>
  )
}

export function ScoreTiles({ scores, onClick }: { scores: Scores; onClick?: () => void }) {
  const tiles = (
    <CardRow>
      <StatTile score value={scores.one} caption="Team 1" tone="yellow" />
      <StatTile score value={scores.two} caption="Team 2" tone="dark" />
    </CardRow>
  )
  return onClick
    ? <button type="button" className="score-button" aria-label="Scoreboard" onClick={onClick}>{tiles}</button>
    : tiles
}

export function ChallengeCard({ photo, points, budget, title, text, proof, onAddPhoto }: {
  photo: string; points: number; budget?: string; title: string; text?: string
  /** The photo already taken, shown in place of the button. */
  proof?: string
  onAddPhoto: () => void
}) {
  return (
    <section className="challenge-card">
      <div className="challenge-card__photo">
        <img src={photo} alt="" />
        <div className="challenge-card__pills">
          <Pill variant="yellow">+{points} points</Pill>
          {budget && <Pill variant="glass" icon="pound">{budget}</Pill>}
        </div>
      </div>
      <div className="challenge-card__body">
        <h2 className="type-t3">{title}</h2>
        {text && <p className="challenge-card__text type-callout">{text}</p>}
        <button
          type="button" className="challenge-card__add type-label"
          aria-label={proof ? 'Photo added. Change it' : undefined} onClick={onAddPhoto}
        >
          {proof
            ? <><img src={proof} alt="" /><CheckBadge /></>
            : <><Icon name="camera" />Add photo proof</>}
        </button>
      </div>
    </section>
  )
}

/** Yellow for done, white for now, dark for later. */
export function UpNext({ done, shown }: { done: number; shown: number }) {
  return (
    <div className="up-next type-caption">
      Up next
      {Array.from({ length: shown }, (_, i) => (
        <span key={i} className={cx('up-next__bar', i < done && 'up-next__bar--done', i === done && 'up-next__bar--now')} />
      ))}
    </div>
  )
}

/** The photo they sent, as a print. */
export function Polaroid({ photo, caption }: { photo: string; caption: string }) {
  return (
    <div className="polaroid-space">
      <figure className="polaroid">
        <img src={photo} alt="" />
        <figcaption className="type-label">{caption}</figcaption>
      </figure>
    </div>
  )
}

export function PointsWon({ points, text }: { points: number; text: string }) {
  return (
    <div className="points-won">
      <span className="points-won__number">+{points}</span>
      <h1 className="type-t3">{text}</h1>
    </div>
  )
}

export function LeadCard({ scores, onClick }: { scores: Scores; onClick: () => void }) {
  const max = Math.max(scores.one, scores.two)
  return (
    <button type="button" className="lead-card" aria-label="Scoreboard" onClick={onClick}>
      {([['Team 1', scores.one, 'yellow'], ['Team 2', scores.two, 'white']] as const).map(([name, score, fill]) => (
        <span key={name} className="lead-card__team type-label">
          <span className="ends-row"><span>{name}</span><span>{score}</span></span>
          <ProgressBar value={score} max={max} height={8} track="deep" fill={fill} label={name} />
        </span>
      ))}
    </button>
  )
}

/** Without a photo the challenge is still locked. */
export function ChallengeTile({ name, points, photo, state, onClick }: {
  name: string; points: number; photo?: string; state: 'done' | 'now' | 'locked'; onClick?: () => void
}) {
  const content = (
    <>
      <span className="challenge-tile__top">
        {photo && state !== 'locked' ? <img src={photo} alt="" /> : <span className="type-t2">?</span>}
        {state === 'done' && <IconTile icon="check" size={24} tone="mint" shape="round" />}
      </span>
      <span className="challenge-tile__text">
        <span className="type-label">{name}</span>
        <span className="challenge-tile__points type-caption">+{points} points</span>
      </span>
    </>
  )
  const className = cx('challenge-tile', state === 'now' && 'challenge-tile--now')
  return onClick
    ? <button type="button" className={className} onClick={onClick}>{content}</button>
    : <div className={className}>{content}</div>
}

export const TileGrid = ({ children }: { children: ReactNode }) => <div className="tile-grid">{children}</div>

/** The leader's column is 200 high; the other is shorter by 70% of the gap in points, as in Figma. */
export function Podium({ scores }: { scores: Scores }) {
  const top = Math.max(scores.one, scores.two)
  const height = (score: number) => Math.max(40, 200 - (top - score) * 0.7)
  return (
    <div className="podium">
      <div className="podium__team podium__team--one">
        <span className="type-big">{scores.one}</span>
        <TeamPattern pattern="yellow" className="podium__bar" style={{ height: height(scores.one) }} />
        <span className="type-label">Team 1</span>
      </div>
      <div className="podium__team">
        <span className="type-big">{scores.two}</span>
        <TeamPattern pattern="stripes" className="podium__bar" style={{ height: height(scores.two) }} />
        <span className="type-label">Team 2</span>
      </div>
    </div>
  )
}

export function FeedRow({ photo, title, when, points }: {
  photo: PhotoName; title: string; when: string; points: number
}) {
  return (
    <div className="feed-row">
      <Thumb photo={photo} width={48} height={48} />
      <span className="feed-row__text">
        <span className="type-label">{title}</span>
        <span className="feed-row__when type-caption">{when}</span>
      </span>
      <span className="feed-row__points type-headline">+{points}</span>
    </div>
  )
}

/** The pattern drawn in Figma. It isn't a real code, so scanning it does nothing. */
const qr = [
  '11111...1..111', '1111.111...111', '111.1.1.1..111', '..111.1...1.11', '1.1111.1111.1.',
  '.....1..111.1.', '.1...11...1.11', '..1.1.111.1111', '.1111..1....1.', '..1111...1.1..',
  '111......1..11', '11111..1.1..1.', '111..1111..11.', '111.1....1..1.',
]

export function QrCard({ children }: { children: ReactNode }) {
  return (
    <div className="qr-card type-label">
      <svg className="qr-card__code" viewBox="0 0 220 220" role="img" aria-label="QR code">
        {qr.flatMap((row, y) => [...row].map((on, x) => on === '1' && (
          <rect key={`${x}-${y}`} x={16 + x * 13.5} y={16 + y * 13.5} width="12" height="12" rx="2" />
        )))}
      </svg>
      {children}
    </div>
  )
}

/** Your new team's pattern, with its name stuck on. */
export function AssignedPanel({ children }: { children: ReactNode }) {
  return (
    <TeamPattern pattern="stripes" className="assigned-panel">
      <TeamSticker tone="ink" large>{children}</TeamSticker>
    </TeamPattern>
  )
}

export function TeamSummary({ photos, more, name, sub }: {
  photos: PhotoName[]; more: number; name: string; sub: string
}) {
  return (
    <div className="team-summary">
      <AvatarStack photos={photos} more={more} />
      <span className="team-summary__text">
        <span className="type-label">{name}</span>
        <span className="team-summary__sub type-caption">{sub}</span>
      </span>
    </div>
  )
}

export function TeamRow({ team, name, photos }: { team: 1 | 2; name: string; photos: PhotoName[] }) {
  return (
    <div className="team-row">
      <TeamPattern pattern={team === 1 ? 'yellow' : 'stripes'} className="team-row__swatch" />
      <span className="team-row__text">
        <span className="type-label">{name}</span>
        <AvatarStack photos={photos} size={24} ring="dark" />
      </span>
    </div>
  )
}

export function DarkNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="dark-note">
      <span className="type-headline">{title}</span>
      <span className="dark-note__text type-caption">{text}</span>
    </div>
  )
}

/** Whose phone it is now, and whose it would be. */
export function HandoverFaces({ from, to }: { from: PhotoName; to: PhotoName }) {
  return (
    <div className="handover-faces">
      <Avatar photo={from} size={72} ring="thick" />
      <IconTile icon="arrow" tone="yellow" shape="round" />
      <Avatar photo={to} size={72} ring="thick" />
    </div>
  )
}

/** A question in a sheet. */
export function SheetText({ title, text }: { title: string; text: string }) {
  return (
    <div className="sheet-text">
      <h2 className="type-t3">{title}</h2>
      <p className="sheet-text__text type-callout">{text}</p>
    </div>
  )
}
