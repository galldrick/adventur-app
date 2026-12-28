import { Avatar } from './Avatar'
import { cx } from './cx'
import { CheckBadge, IconTile } from './IconTile'
import type { PhotoName } from './images'
import { ListRow } from './ListRow'
import './PayChoices.css'

type Choice = { selected: boolean; onSelect: () => void }

const Mark = ({ selected }: { selected: boolean }) =>
  selected ? <CheckBadge /> : <span className="pay-mark" />

/** Everyone pays their own share, shown as one circle per person. */
export function SplitChoice({ amount, photos, honour, note, selected, onSelect }: Choice & {
  amount: string; photos: PhotoName[]; honour: boolean; note: string
}) {
  return (
    <button
      type="button"
      className={cx('split-choice', selected && 'split-choice--selected')}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="split-choice__top">
        <span className="type-t3">Split it</span>
        <Mark selected={selected} />
      </span>
      <span className="split-choice__amount">
        <span className="type-big">{amount}</span>
        <span className="split-choice__each type-callout">each, paid from your link</span>
      </span>
      <span className="split-choice__people">
        <Avatar text="You" tone="yellow" ring />
        {honour && <Avatar icon="gift" tone="ink" />}
        {photos.map((photo, i) => <Avatar key={i} photo={photo} />)}
      </span>
      <span className="split-choice__note type-caption">{note}</span>
    </button>
  )
}

/** The organiser covers everyone. */
export function FullChoice({ sub, selected, onSelect }: Choice & { sub: string }) {
  return (
    <ListRow
      surface={selected ? 'butter' : 'soft'}
      leading={<IconTile icon="pound" tone={selected ? 'yellow' : 'white'} />}
      title="Pay in full"
      sub={sub}
      trailing={<Mark selected={selected} />}
      selected={selected}
      onClick={onSelect}
    />
  )
}
