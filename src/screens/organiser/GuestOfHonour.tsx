import { useState } from 'react'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { DayStep } from '../../components/DayStep'
import { Field } from '../../components/Field'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { HonourCard } from '../../components/PersonCards'
import { Screen, Section } from '../../components/Screen'
import { Toggle } from '../../components/Toggle'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { usePrototype } from '../../state/PrototypeProvider'

export function GuestOfHonour() {
  const { state, update } = usePrototype()
  const goBack = useGoBack(`/booking/${booking.id}`)
  const [name, setName] = useState(state.draft.honourName)
  const [surprise, setSurprise] = useState(state.surprise)

  const save = () => {
    update({ surprise, draft: { ...state.draft, guestOfHonour: true, honourName: name.trim() } })
    goBack()
  }

  return (
    <Screen footer={<ActionBar><Button disabled={!name.trim()} onClick={save}>Save</Button></ActionBar>}>
      <TopNav title="Guest of honour" onLeft={goBack} />
      <HonourCard name={name} badge="Goes free" />
      <Field label="Name" value={name} maxLength={20} autoComplete="off" onChange={(e) => setName(e.target.value)} />
      <ListRow
        surface="soft"
        strongSub
        leading={<IconTile icon="gift" />}
        title="Keep it a surprise"
        sub="No invite. Revealed when you’re together."
        trailing={<Toggle on={surprise} onChange={setSurprise} label="Keep it a surprise" />}
      />
      <Section title="What happens on the day">
        <CardRow>
          <DayStep step={1} text="You start the event" />
          <DayStep step={2} text={`The app reveals ${name.trim() || 'them'}`} />
          <DayStep step={3} text="Teams are drawn" />
        </CardRow>
      </Section>
    </Screen>
  )
}
