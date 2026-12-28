import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { EndsRow, ReadyCount, ReadyGrid } from '../../components/DayParts'
import { IconTile } from '../../components/IconTile'
import { Pill } from '../../components/Pill'
import { ProgressBar } from '../../components/ProgressBar'
import { Screen } from '../../components/Screen'
import { Note } from '../../components/Tiles'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { payers, people } from '../../data/people'

/** TODO(decision): in surprise mode, should Jordan show here before the reveal? The 12th person is just "Waiting". */
export function StartEvent() {
  const navigate = useNavigate()
  const close = useGoBack(`/booking/${booking.id}`)
  const of = payers.length + 1
  return (
    <Screen
      surface="ink"
      footer={
        <ActionBar surface="ink">
          <Button icon="zap" onClick={() => navigate('/day/check')}>Start event</Button>
        </ActionBar>
      }
    >
      <EndsRow>
        <Pill variant="on-dark" icon="clock">Today · {booking.time}</Pill>
        <IconTile icon="close" tone="on-dark" shape="control" label="Close" onClick={close} />
      </EndsRow>
      <ReadyCount label={experiences[booking.experience].name} ready={payers.length} of={of} />
      <ProgressBar value={payers.length} max={of} height={8} track="deep" label="People ready" />
      <ReadyGrid names={payers.map((id) => people[id].first)} waiting={1} />
      <Note onDark icon="info" onClick={() => navigate('/game/late-join')}>
        Late? They can join by scanning your phone.
      </Note>
    </Screen>
  )
}
