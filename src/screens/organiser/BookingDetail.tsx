import { useNavigate } from 'react-router-dom'
import { AvatarStack } from '../../components/Avatar'
import { Button, ButtonRow } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { FactTile } from '../../components/FactTile'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { PaymentsCard } from '../../components/PaymentCards'
import { PhotoHeader, RisingSheet } from '../../components/PhotoHeader'
import { Pill } from '../../components/Pill'
import { Heading, Screen, Section } from '../../components/Screen'
import { useGoBack } from '../../components/useGoBack'
import { booking, deadline } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { bookedHonour, groupPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { GuestBooking } from '../guest/GuestBooking'
import './Organiser.css'

export function BookingDetail() {
  return usePrototype().state.role === 'guest' ? <GuestBooking /> : <OrganiserDetail />
}

/** Changing or cancelling a booking isn't designed, so it isn't here. */
function OrganiserDetail() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack('/bookings')
  const honour = bookedHonour(state)
  const { count, of, collected, total } = groupPayments(state)
  const here = `/booking/${booking.id}`
  const share = () => navigate('/book/done/share')
  // TODO(decision): only for groups over a certain price, and that price isn't set
  const invite = () => (state.draft.pay === 'full' ? navigate(`${here}/add-group`) : share())
  // Once the game is on, this goes back to it instead of starting again
  const startPath = { waiting: '/day/start', playing: '/game', finished: `/results/${booking.id}` }[state.game.stage]
  const paidText = `${count} of ${of} paid`

  return (
    <Screen
      hero={
        <PhotoHeader
          photo="champ"
          height={320}
          buttons={
            <>
              <IconTile icon="back" tone="glass" shape="round" label="Back" onClick={goBack} />
              <IconTile icon="share" tone="glass" shape="round" label="Share" onClick={share} />
            </>
          }
        />
      }
    >
      <RisingSheet>
        <Heading overline="Only you can see this" title={experiences[booking.experience].name} />
        <CardRow>
          <FactTile highlight icon="calendar" caption="Date" value={booking.dateShort} />
          <FactTile icon="clock" caption="Starts" value={booking.time} />
          <FactTile icon="pin" caption="Where" value={booking.place} />
        </CardRow>
        <PaymentsCard
          paid={count}
          of={of}
          amount={`${pounds(collected)} of ${pounds(total)}`}
          sub={count < of ? `${paidText} · deadline ${deadline.short}` : paidText}
          onClick={() => navigate(`${here}/payments`)}
        />
        <Section
          title="Who’s coming"
          aside={<span className="quiet-label type-label">{honour ? `11 + ${honour.name}` : '11'}</span>}
        >
          <div className="who-row">
            {/* "+4" as drawn, though 11 people would make it "+6" */}
            <AvatarStack photos={['champ', 'run', 'chips', 'flash', 'champ']} more={4} />
            <Pill icon="plus" onClick={invite}>Invite</Pill>
          </div>
        </Section>
        {honour && (
          <ListRow
            surface="butter"
            compact
            leading={<IconTile icon="gift" tone="ink-yellow" shape="round" />}
            title={`${honour.name} · guest of honour`}
            sub={honour.surprise && 'Surprise on · no invite sent'}
            arrow
            onClick={() => navigate(`${here}/guest-of-honour`)}
          />
        )}
        <ListRow
          surface="soft"
          strongSub
          leading={<IconTile icon="zap" />}
          title="Start event"
          sub={state.gameDay ? 'Only you can start it.' : `Unlocks on ${booking.dateShort}. Only you can start it.`}
          // TODO(decision): the unlocked look isn't designed, so it only gains an arrow
          arrow={state.gameDay}
          onClick={state.gameDay ? () => navigate(startPath) : undefined}
        />
        <ButtonRow>
          <Button variant="soft" icon="share" onClick={share}>Share invite</Button>
          <Button variant="soft" icon="info" onClick={() => navigate('/help')}>Get help</Button>
        </ButtonRow>
      </RisingSheet>
    </Screen>
  )
}
