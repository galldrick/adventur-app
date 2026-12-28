import { useState } from 'react'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { DeadlineCard } from '../../components/PaymentCards'
import { Screen, Section } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking, deadline, unpaid } from '../../data/booking'
import { tiers } from '../../data/experiences'
import type { PersonId } from '../../data/people'
import { pounds } from '../../state/derived'
import { NudgeRow } from './NudgeRow'
import './Organiser.css'

/** TODO(decision): the deadline, and when unpaid shares are charged, are placeholders. */
export function Deadline() {
  const goBack = useGoBack(`/booking/${booking.id}`)
  const [nudged, setNudged] = useState<PersonId[]>([])
  const waiting = unpaid.nearDeadline
  const share = tiers.premium.price
  return (
    <Screen
      footer={
        <ActionBar>
          <Button icon="bell" disabled={nudged.length === waiting.length} onClick={() => setNudged(waiting)}>
            Remind both now
          </Button>
        </ActionBar>
      }
    >
      <TopNav title="Payment deadline" onLeft={goBack} />
      <DeadlineCard days={2} text={`Deadline ${deadline.short}, ${deadline.time}`} />
      <Section title="Not paid yet">
        <div className="people-list">
          {waiting.map((id) => (
            <NudgeRow
              key={id} id={id} size={48} sub={`${pounds(share)} · 2 reminders sent`}
              nudged={nudged.includes(id)} onNudge={() => setNudged([...nudged, id])}
            />
          ))}
        </div>
      </Section>
      <ListRow
        surface="ink"
        leading={<IconTile icon="info" tone="dark" />}
        title={`If they don’t pay, you cover ${pounds(share * waiting.length)}`}
        sub={`Charged to your card on ${deadline.chargedOn}`}
      />
    </Screen>
  )
}
