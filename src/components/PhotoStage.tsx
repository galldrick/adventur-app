import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'
import { IconTile } from './IconTile'
import { photoUrl, type PhotoName } from './images'
import './Glass.css'
import './PhotoStage.css'

/** A photo that fills the whole screen. Goes in a Screen's `backdrop`. */
export function PhotoBackdrop({ photo, dim }: { photo: PhotoName; dim?: 'soft' | 'strong' }) {
  return (
    <div className={cx('photo-backdrop', dim && `photo-backdrop--${dim}`)}>
      <img src={photoUrl(photo)} alt="" />
    </div>
  )
}

/** The name, as big as it gets. */
export function RevealCard({ before, name, text }: { before: string; name: string; text: string }) {
  return (
    <div className="reveal">
      <span className="reveal__badge"><IconTile icon="gift" size={72} tone="yellow" shape="round" /></span>
      <div className="stage-panel glass glass--dark">
        <span className="type-t2">{before}</span>
        <h1 className="reveal__name">{name}</h1>
        <p className="type-callout">{text}</p>
      </div>
    </div>
  )
}

type StoryProps = {
  page: number; pages: number; title: string; text: string
  children?: ReactNode; onNext: () => void; onClose: () => void
}

/** One card of a story. Tap anywhere for the next one. */
export function Story({ page, pages, title, text, children, onNext, onClose }: StoryProps) {
  return (
    <div className="story">
      <button type="button" className="story__next" aria-label="Next" onClick={onNext} />
      <div className="story__bars">
        {Array.from({ length: pages }, (_, i) => (
          <span key={i} className={cx('story__bar', i < page && 'story__bar--seen')} />
        ))}
      </div>
      <div className="story__close">
        <IconTile icon="close" tone="on-dark" shape="control" label="Close" onClick={onClose} />
      </div>
      <div className="story__panel stage-panel glass glass--dark">
        <span className="story__label type-label">{`How it works · ${page} of ${pages}`}</span>
        <h1 className="type-t2">{title}</h1>
        <p className="type-callout">{text}</p>
        {children}
      </div>
      <span className="story__hint type-label">Tap to continue</span>
    </div>
  )
}

/** Something small next to a few faces. */
export const FacesLine = ({ faces, children }: { faces: ReactNode; children: ReactNode }) => (
  <div className="faces-line type-label">{faces}{children}</div>
)

type CameraProps = {
  label: string; title: string
  /** What's in the picker button, bottom left. */
  recent: PhotoName
  onShoot: () => void; onPick: (file: File) => void; onClose: () => void
}

/** Pretends to be the camera. The bottom-left photo opens the phone's real photo picker. */
export function CameraControls({ label, title, recent, onShoot, onPick, onClose }: CameraProps) {
  return (
    <div className="camera">
      <div className="camera__task glass glass--panel glass--dark">
        <span className="camera__label type-caption">{label}</span>
        <h1 className="type-headline">{title}</h1>
      </div>
      <div className="camera__frame" aria-hidden><i /><i /><i /><i /></div>
      <div className="camera__buttons">
        <label className="camera__recent">
          <img src={photoUrl(recent)} alt="Choose a photo" />
          <input
            type="file" accept="image/*"
            onChange={(e) => e.target.files?.[0] && onPick(e.target.files[0])}
          />
        </label>
        <button type="button" className="camera__shutter" aria-label="Take photo" onClick={onShoot} />
        <button type="button" className="camera__close" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
    </div>
  )
}
