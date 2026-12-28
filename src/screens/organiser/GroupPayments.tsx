import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { AvatarStack } from '../../components/Avatar'
import { Button } from '../../components/Button'
import type { PhotoName } from '../../components/images'
import { PaymentsRing } from '../../components/PaymentCards'
import { Screen, Section } from '../../components/Screen'
import { SuccessNote } from '../../components/Success'
import { TextButton } from '../../components/Tiles'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking, unpaid } from '../../data/booking'
import type { PersonId } from '../../data/people'
import { groupPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { NudgeRow } from './NudgeRow'
import './Organiser.css'

const photos: PhotoName[] = ['champ', 'run', 'chips', 'flash']

export function GroupPayments() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack(`/booking/${booking.id}`)
  const [nudged, setNudged] = useState<PersonId[]>([])
  const { count, of, collected, total } = groupPayments(state)
  const waiting = count < of ? unpaid.atEight : []
  const share = () => navigate('/book/done/share')

  return (
    <Screen footer={<ActionBar><Button icon="share" onClick={share}>Share link again</Button></ActionBar>}>
      <TopNav title="Group payments" onLeft={goBack} right={{ icon: 'share', label: 'Share', onClick: share }} />
      <PaymentsRing paid={count} of={of} collected={pounds(collected)} total={pounds(total)} />
      <SuccessNote strong>
        {waiting.length > 0 ? `On track. ${waiting.length} people have 9 days left.` : 'Everyone’s paid'}
      </SuccessNote>
      {waiting.length > 0 && (
        <Section
          title="Still to pay"
          aside={<TextButton quiet onClick={() => setNudged(waiting)}>Remind all</TextButton>}
        >
          <div className="people-list">
            {waiting.map((id) => (
              <NudgeRow key={id} id={id} nudged={nudged.includes(id)} onNudge={() => setNudged([...nudged, id])} />
            ))}
          </div>
        </Section>
      )}
      <Section title="Paid">
        <AvatarStack photos={Array.from({ length: count }, (_, i) => photos[i % photos.length])} />
      </Section>
    </Screen>
  )
}
