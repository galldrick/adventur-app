import { Icon } from './Icon'
import { photoUrl, type PhotoName } from './images'
import './ShareParts.css'

/** How the link looks when it arrives in a chat. */
export function LinkPreview({ photo, title, sub }: { photo?: PhotoName; title: string; sub: string }) {
  return (
    <div className="link-preview">
      <div className="link-preview__photo">
        {photo ? <img src={photoUrl(photo)} alt="" /> : <Icon name="zap" size={24} />}
      </div>
      <div className="link-preview__text">
        <span className="type-headline">{title}</span>
        <span className="link-preview__sub type-caption">{sub}</span>
      </div>
    </div>
  )
}

const apps = [
  { id: 'messages', name: 'Messages' },
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'mail', name: 'Mail' },
  { id: 'more', name: 'More' },
] as const

/** Plain coloured circles, as drawn: the app icons are placeholders. */
export function ShareApps({ onShare }: { onShare: () => void }) {
  return (
    <div className="share-apps">
      {apps.map(({ id, name }) => (
        <button key={id} type="button" className="share-apps__app" onClick={onShare}>
          <span className="share-apps__circle" style={{ background: `var(--share-${id})` }} />
          <span className="type-caption">{name}</span>
        </button>
      ))}
    </div>
  )
}
