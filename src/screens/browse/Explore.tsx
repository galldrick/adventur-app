import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingStrip } from '../../components/BookingStrip'
import { Chip, ChipRow } from '../../components/Chip'
import type { IconName } from '../../components/Icon'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { PhotoCard } from '../../components/PhotoCard'
import { Pill } from '../../components/Pill'
import { PriceHighlight } from '../../components/PriceHighlight'
import { Screen } from '../../components/Screen'
import { SearchButton } from '../../components/SearchBar'
import { booking } from '../../data/booking'
import { experiences, type ExperienceId } from '../../data/experiences'
import { people } from '../../data/people'
import { groupPayments, pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSaved } from '../../state/useSaved'
import './Browse.css'

/** Figma draws one featured day out. Each chip features a day out of that type. */
const chips: { label: string; icon?: IconName; feature: ExperienceId }[] = [
  { label: 'All', feature: 'budget-vs-luxury' },
  { label: 'Daytime', icon: 'sun', feature: 'team-vs-team' },
  { label: 'Night out', icon: 'moon', feature: 'pub-golf' },
  { label: 'Teams', icon: 'users', feature: 'team-vs-team' },
]

const names = { organiser: people.alex, guest: people.sam, honour: people.jordan } as const

export function Explore() {
  const { state } = usePrototype()
  const { isSaved, toggle } = useSaved()
  const navigate = useNavigate()
  const [chip, setChip] = useState(chips[0])
  const day = experiences[chip.feature]
  const person = state.role in names ? names[state.role as keyof typeof names] : undefined
  const payments = groupPayments(state)

  return (
    <Screen tab="Explore">
      <header className="explore-header">
        <div>
          {state.signedIn && person && (
            <p className="explore-header__hello type-caption">Afternoon, {person.first}</p>
          )}
          <h1 className="type-t2">Where to this weekend?</h1>
        </div>
        <IconTile icon="bell" tone="soft" shape="control" label="Notifications" onClick={() => navigate('/inbox')} />
      </header>
      <SearchButton onSearch={() => navigate('/search')} onFilter={() => navigate('/explore/filters')} />
      {state.signedIn && state.bookingMade && state.role === 'organiser' && (
        <BookingStrip
          photo="champ"
          title={experiences[booking.experience].name}
          when={`${booking.daysToGo} days`}
          paid={payments.count}
          of={payments.of}
          onClick={() => navigate(`/booking/${booking.id}`)}
        />
      )}
      <ChipRow>
        {chips.map((c) => (
          <Chip key={c.label} icon={c.icon} active={c === chip} onClick={() => setChip(c)}>{c.label}</Chip>
        ))}
      </ChipRow>
      <PhotoCard
        photo={day.photo ?? 'champ'}
        title={day.name}
        sub={day.sub}
        aside={<PriceHighlight amount={pounds(day.price)} />}
        // TODO(decision): only show this pill if booking data backs it up
        tag={day.id === 'budget-vs-luxury' && <Pill variant="yellow" icon="star">Most booked for birthdays</Pill>}
        saved={isSaved(day.id)}
        onSave={() => toggle(day.id)}
        onOpen={() => navigate(`/experience/${day.id}`)}
      />
      <ListRow
        surface="butter"
        leading={<IconTile icon="zap" />}
        title="Not sure what to pick?"
        sub="3 questions, then your best match"
        arrow
        onClick={() => navigate('/match/1')}
      />
    </Screen>
  )
}
