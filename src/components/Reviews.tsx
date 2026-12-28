import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { photoUrl, type PhotoName } from './images'
import { ProgressBar } from './ProgressBar'
import './Reviews.css'

export function Stars() {
  return (
    <span className="stars" role="img" aria-label="5 stars">
      {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={16} filled />)}
    </span>
  )
}

export function ReviewCard({ photo, name, about, text, stars }: {
  photo: PhotoName; name: string; about: string; text: string; stars?: boolean
}) {
  return (
    <article className="review-card">
      <div className="review-card__top">
        <Avatar photo={photo} size={32} />
        <span className="review-card__who">
          <span className="type-label">{name}</span>
          <span className="review-card__about type-caption">{about}</span>
        </span>
        {stars && <Stars />}
      </div>
      <p className="type-callout">{text}</p>
    </article>
  )
}

/** The score, stars and how many people gave each rating. */
export function RatingSummary({ score, count, shares }: {
  score: string; count: number
  /** Percentages for 5 stars down to 1. */
  shares: readonly number[]
}) {
  return (
    <div className="rating">
      <div className="rating__score">
        <span className="type-hero">{score}</span>
        <Stars />
        <span className="rating__count type-caption">{count} reviews</span>
      </div>
      <div className="rating__bars">
        {shares.map((share, i) => (
          <div key={i} className="rating__row">
            <span className="rating__count type-caption">{5 - i}</span>
            <ProgressBar value={share} fill={i === 0 ? 'yellow' : 'ink'} label={`${5 - i} stars`} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** One large photo and two small ones; the last shows how many more there are. */
export function PhotoMosaic({ photos, more }: { photos: [PhotoName, PhotoName, PhotoName]; more: number }) {
  return (
    <div className="mosaic">
      {photos.map((photo) => <img key={photo} className="mosaic__photo" src={photoUrl(photo)} alt="" />)}
      <span className="mosaic__more type-t3">+{more}</span>
    </div>
  )
}
