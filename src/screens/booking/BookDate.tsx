import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { DateTile } from '../../components/Dates'
import { OptionCard } from '../../components/OptionCard'
import { Pill } from '../../components/Pill'
import { PriceHighlight } from '../../components/PriceHighlight'
import { Section } from '../../components/Screen'
import { Stepper } from '../../components/Stepper'
import { booking } from '../../data/booking'
import { bookable, describeDate } from '../../data/dates'
import { tiers } from '../../data/experiences'
import { pounds } from '../../state/derived'
import { useDraft } from '../../state/useDraft'
import { BookStep } from './BookStep'

export function BookDate() {
  const { draft, day, tier, honour, payers, total, change } = useDraft()
  const navigate = useNavigate()
  return (
    <BookStep
      step={1}
      time="about 2 minutes"
      anchor={`${booking.place} · ${day.length}`}
      summary={{ label: `${payers} pay${honour ? ` · ${honour} free` : ''}`, value: pounds(total) }}
      buttons={<Button onClick={() => navigate('/book/2')}>Continue</Button>}
    >
      <Section title="March 2027" aside={<Pill variant="butter" icon="zap">2 dates left in March</Pill>}>
        <CardRow>
          {bookable.map(({ date, free }) => {
            const { weekday, day: number, withMonth } = describeDate(date)
            return (
              <DateTile
                key={date} weekday={weekday} day={number} free={free} label={withMonth}
                selected={draft.date === date} onSelect={() => change({ date })}
              />
            )
          })}
        </CardRow>
      </Section>
      {/* Only Budget vs Luxury has a known group size: 6 to 20 */}
      <Stepper
        big label="Group" unit="people" value={draft.people}
        min={tier ? 6 : 2} max={tier ? 20 : 30}
        onChange={(people) => change({ people })}
      />
      {tier && (
        <CardRow>
          {Object.values(tiers).map(({ id, name, price, about, photo }) => (
            <OptionCard
              key={id} photo={photo} title={name} sub={about}
              selected={id === tier.id} onSelect={() => change({ tier: id })}
            >
              <PriceHighlight plain amount={pounds(price)} />
            </OptionCard>
          ))}
        </CardRow>
      )}
    </BookStep>
  )
}
