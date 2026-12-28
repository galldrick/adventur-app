import { useState } from 'react'
import { Sticker } from '../../components/Collage'
import { GroupedList } from '../../components/GroupedList'
import { EmptyMark, IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { PhotoHeader, RisingSheet } from '../../components/PhotoHeader'
import { Screen } from '../../components/Screen'
import { booking } from '../../data/booking'
import { bookedHonour, groupPayments } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

const Tick = ({ done }: { done: boolean }) =>
  done ? <IconTile icon="check" size={24} tone="mint" shape="round" /> : <EmptyMark />

/** TODO(decision): the checklist items are suggestions. The last two can be ticked off by hand. */
export function GetReady() {
  const { state } = usePrototype()
  const honour = bookedHonour(state)
  const { count, of } = groupPayments(state)
  const [ticked, setTicked] = useState<string[]>([])
  const toggle = (id: string) => setTicked(ticked.includes(id) ? ticked.filter((t) => t !== id) : [...ticked, id])

  const byHand = [
    { title: 'Charge your phone', sub: 'The game runs on it' },
    { title: `Start at ${booking.time}`, sub: 'Tap Start event when you’re all there' },
  ]
  return (
    <Screen
      tab="Bookings"
      hero={
        <PhotoHeader flat photo="flash" height={360}>
          <Sticker large x={22} y={266} tilt={5}>Tomorrow!</Sticker>
        </PhotoHeader>
      }
    >
      <RisingSheet flat>
        <h1 className="type-t2">Get ready to start</h1>
        <GroupedList>
          <ListRow leading={<Tick done={count === of} />} title="Everyone’s paid" sub={`${count} of ${of}`} />
          {honour?.surprise && (
            <ListRow leading={<Tick done />} title={`${honour.name}’s a surprise`} sub="Keep it quiet!" />
          )}
          {byHand.map(({ title, sub }) => (
            <ListRow
              key={title} leading={<Tick done={ticked.includes(title)} />} title={title} sub={sub}
              selected={ticked.includes(title)} onClick={() => toggle(title)}
            />
          ))}
        </GroupedList>
      </RisingSheet>
    </Screen>
  )
}
