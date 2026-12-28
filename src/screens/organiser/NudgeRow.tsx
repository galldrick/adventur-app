import { Avatar } from '../../components/Avatar'
import { ListRow } from '../../components/ListRow'
import { Pill } from '../../components/Pill'
import { people, type PersonId } from '../../data/people'

/** Someone who hasn't paid, with a button to remind them. Nothing is really sent. */
export function NudgeRow({ id, sub, size = 40, nudged, onNudge }: {
  id: PersonId; sub?: string; size?: 40 | 48; nudged: boolean; onNudge: () => void
}) {
  const { name, photo } = people[id]
  return (
    <ListRow
      leading={<Avatar photo={photo} size={size} />}
      title={name}
      sub={sub}
      // TODO(decision): Figma has no "sent" state, so this is a stand-in
      trailing={nudged
        ? <Pill variant="mint" icon="check">Nudged</Pill>
        : <Pill icon="bell" onClick={onNudge}>Nudge</Pill>}
    />
  )
}
