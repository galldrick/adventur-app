import { useRef, type ReactNode } from 'react'
import { Avatar, AvatarStack } from './Avatar'
import { CardRow } from './CardRow'
import { Collage, Sticker } from './Collage'
import { cx } from './cx'
import { Icon } from './Icon'
import { CheckBadge, IconTile } from './IconTile'
import { photoUrl, type PhotoName } from './images'
import { Logo } from './Logo'
import { Pill } from './Pill'
import { ProgressBar } from './ProgressBar'
import { StatusBar } from './StatusBar'
import { Thumb } from './Thumb'
import './Glass.css'
import './AfterParts.css'

type Scores = { one: number; two: number }

/** The winner's photo with the final scores on glass over the bottom of it. */
export function ResultHero({ photo, sticker, title, sub, scores }: {
  photo: PhotoName; sticker: string; title: string; sub: string; scores: Scores
}) {
  const max = Math.max(scores.one, scores.two)
  return (
    <div className="result-hero">
      <img className="result-hero__photo" src={photoUrl(photo)} alt="" />
      <StatusBar tone="light" overlay />
      <div className="result-hero__sticker"><Collage height={0}><Sticker large x={21} y={96} tilt={6}>{sticker}</Sticker></Collage></div>
      <section className="result-panel glass">
        <div className="result-panel__top">
          <span className="result-panel__tile" />
          <div>
            <h1 className="type-t2">{title}</h1>
            <p className="result-panel__sub type-label">{sub}</p>
          </div>
        </div>
        {([['Team 1', scores.one, 'yellow'], ['Team 2', scores.two, 'ink']] as const).map(([name, score, fill]) => (
          <div key={name} className="result-panel__team type-label">
            <span className="result-panel__score"><span>{name}</span><span>{score}</span></span>
            <ProgressBar value={score} max={max} height={10} track="white" fill={fill} label={name} />
          </div>
        ))}
      </section>
    </div>
  )
}

/** A few photos and how many more there are. Opens the gallery. */
export function PhotoStrip({ photos, more, onOpen }: { photos: PhotoName[]; more: number; onOpen: () => void }) {
  return (
    <button type="button" className="photo-strip" aria-label="Open gallery" onClick={onOpen}>
      <CardRow>
        {photos.map((photo) => <Thumb key={photo} photo={photo} height={84} />)}
        <span className="photo-strip__more type-headline">+{more}</span>
      </CardRow>
    </button>
  )
}

/** The story-sized card people share. */
export function ShareCard({ photo, sticker, scores, about, stats }: {
  photo: PhotoName; sticker: string; scores: Scores; about: string; stats: { value: string; caption: string }[]
}) {
  return (
    <article className="share-card">
      <div className="share-card__photo">
        <img src={photoUrl(photo)} alt="" />
        <div className="share-card__sticker"><Collage height={0}><Sticker small x={14} y={217} tilt={6}>{sticker}</Sticker></Collage></div>
      </div>
      <div className="share-card__body">
        <span className="type-big">{scores.one} – {scores.two}</span>
        <span className="type-label">{about}</span>
        <div className="share-card__stats">
          {stats.map(({ value, caption }) => (
            <span key={caption} className="share-card__stat">
              <span className="type-headline">{value}</span>
              <span className="share-card__caption type-caption">{caption}</span>
            </span>
          ))}
        </div>
        <span className="share-card__brand type-label"><Logo size={20} dark />adventur</span>
      </div>
    </article>
  )
}

export function GalleryHeading({ count, sub, faces, more }: {
  count: number; sub: string; faces: PhotoName[]; more: number
}) {
  return (
    <div className="gallery-heading">
      <div>
        <h1 className="type-t2">{count} photos</h1>
        <p className="gallery-heading__sub type-caption">{sub}</p>
      </div>
      <AvatarStack photos={faces} more={more} size={28} />
    </div>
  )
}

const heights = [[220, 150, 180], [160, 210, 170]]

/** Two columns of photos at different heights. Challenge photos keep their label. */
export function Masonry({ photos, onOpen }: {
  photos: { number: number; photo: string; label?: string }[]; onOpen: (number: number) => void
}) {
  return (
    <div className="masonry">
      {heights.map((sizes, column) => (
        <div key={column} className="masonry__column">
          {photos.filter((_, i) => i % 2 === column).map(({ number, photo, label }, i) => (
            <button
              key={number} type="button" className="masonry__photo" style={{ height: sizes[i % 3] }}
              aria-label={label ?? `Photo ${number}`} onClick={() => onOpen(number)}
            >
              <img src={photo} alt="" loading="lazy" />
              {label && <Pill variant="glass">{label}</Pill>}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

/** One photo, edge to edge. Swipe for the next or last one. */
export function PhotoViewer({ photo, place, face, by, about, liked, onLike, onClose, onShare, onMove }: {
  photo: string; place: string; face: PhotoName; by: string; about?: string
  liked: boolean; onLike: () => void; onClose: () => void; onShare: () => void
  onMove: (by: 1 | -1) => void
}) {
  const from = useRef<number | null>(null)
  return (
    <div className="viewer">
      <div className="viewer__bar">
        <button type="button" className="viewer__button" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        <span className="type-label">{place}</span>
        <button type="button" className="viewer__button" aria-label="Share" onClick={onShare}><Icon name="share" /></button>
      </div>
      <div
        className="viewer__photo"
        onPointerDown={(e) => { from.current = e.clientX }}
        onPointerUp={(e) => {
          const moved = from.current === null ? 0 : e.clientX - from.current
          from.current = null
          if (Math.abs(moved) > 40) onMove(moved < 0 ? 1 : -1)
        }}
        onPointerCancel={() => { from.current = null }}
      >
        <img src={photo} alt="" draggable={false} />
      </div>
      <div className="viewer__info">
        <Avatar photo={face} size={36} />
        <span className="viewer__text">
          <span className="type-label">{by}</span>
          {about && <span className="viewer__about type-caption">{about}</span>}
        </span>
        <button type="button" className="viewer__like" aria-label="Like" aria-pressed={liked} onClick={onLike}>
          <Icon name="heart" filled={liked && 'solid'} />
        </button>
      </div>
    </div>
  )
}

/** Pretends to be the phone's photos. */
export function PickGrid({ photos, picked, onToggle }: {
  photos: PhotoName[]; picked: number[]; onToggle: (index: number) => void
}) {
  return (
    <div className="pick-grid">
      {photos.map((photo, i) => {
        const on = picked.includes(i)
        return (
          <button
            key={i} type="button" className="pick-grid__photo" aria-label={`Photo ${i + 1}`}
            aria-pressed={on} onClick={() => onToggle(i)}
          >
            <img src={photoUrl(photo)} alt="" />
            {on ? <CheckBadge /> : <span className="pick-grid__empty" />}
          </button>
        )
      })}
    </div>
  )
}

export function UploadProgress({ done, of }: { done: number; of: number }) {
  const percent = Math.round((done / of) * 100)
  return (
    <div className="upload-progress" role="status">
      <div className="upload-progress__top">
        <span className="type-headline">Uploading {done} of {of}</span>
        <span className="type-label">{percent}%</span>
      </div>
      <ProgressBar value={percent} height={8} track="white" label="Uploaded" />
    </div>
  )
}

/** Real photos, too blurred to make out. */
export function BlurredPhotos({ rows }: { rows: PhotoName[][] }) {
  return (
    <div className="blurred" aria-hidden>
      {rows.map((row, i) => (
        <div key={i} className="blurred__row">
          <CardRow>{row.map((photo) => <Thumb key={photo} photo={photo} height={140} />)}</CardRow>
        </div>
      ))}
    </div>
  )
}

export function UnlockCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="unlock-card">
      <IconTile icon="camera" size={56} tone="yellow" shape="round" />
      <h1 className="type-t3">{title}</h1>
      <p className="unlock-card__text type-callout">{text}</p>
    </section>
  )
}

/** The dark countdown over the photos. */
export const DaysBadge = ({ children }: { children: ReactNode }) => <span className="days-badge type-t3">{children}</span>

/** A finished day. Archived ones fade and say why. */
export function PastCard({ photo, title, when, note, archived, onOpen }: {
  photo: PhotoName; title: string; when: string; note: string; archived?: boolean; onOpen?: () => void
}) {
  const className = cx('past-card', archived && 'past-card--archived')
  const content = (
    <>
      <Thumb photo={photo} width={72} height={72} />
      <span className="past-card__text">
        <span className="type-headline">{title}</span>
        <span className="past-card__when type-caption">{when}</span>
        <Pill variant={archived ? 'white' : 'yellow'} icon={archived ? 'history' : 'trophy'}>{note}</Pill>
      </span>
    </>
  )
  return onOpen
    ? <button type="button" className={className} onClick={onOpen}>{content}</button>
    : <div className={className}>{content}</div>
}
