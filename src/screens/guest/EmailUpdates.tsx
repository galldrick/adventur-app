import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { Heading, Screen, Section } from '../../components/Screen'
import { Timeline } from '../../components/Timeline'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { emailOf } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

export function EmailUpdates() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack(`/join/${booking.invitePath}/done`)
  const [email, setEmail] = useState(emailOf(state))

  // Nothing is sent
  const save = () => {
    update({ email, guest: { ...state.guest, updates: 'email' } })
    navigate('/bookings')
  }

  return (
    <Screen
      footer={<ActionBar><Button disabled={!email.includes('@')} onClick={save}>Save</Button></ActionBar>}
    >
      <TopNav onLeft={goBack} />
      <Heading title="We’ll email you instead" text="No account needed. You can make one any time." />
      <Field
        highlight label="Email" type="email" value={email} autoComplete="off"
        onChange={(e) => setEmail(e.target.value)}
      />
      <Section title="What you’ll get">
        <Timeline
          compact
          items={[
            { icon: 'clock', title: 'A week before', sub: 'Date, time and where to meet', done: true },
            { icon: 'bell', title: 'The day before', sub: 'A quick reminder' },
            // TODO(decision): the price a day has to be over
            { icon: 'zap', title: 'When it starts', sub: 'Only for days over £X each' },
            { icon: 'camera', title: 'Afterwards', sub: 'Results, and how to see the photos' },
          ]}
        />
      </Section>
    </Screen>
  )
}
