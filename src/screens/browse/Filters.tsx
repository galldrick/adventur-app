import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BottomSheet } from '../../components/BottomSheet'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { Chip } from '../../components/Chip'
import type { IconName } from '../../components/Icon'
import { IconTile } from '../../components/IconTile'
import { Group, Section } from '../../components/Screen'
import { Histogram, RangeSlider } from '../../components/Slider'
import { Stepper } from '../../components/Stepper'
import { ChoiceTile } from '../../components/Tiles'
import { useGoBack } from '../../components/useGoBack'
import { daysOut, findDays, whens } from '../../data/browse'
import { pounds } from '../../state/derived'
import { startingFilters, type Filters as FilterState } from '../../state/prototype'
import { usePrototype } from '../../state/PrototypeProvider'
import './Browse.css'

const LOWEST = 20
const HIGHEST = 100
const toPosition = (price: number) => (price - LOWEST) / (HIGHEST - LOWEST)
const toPrice = (position: number) => Math.round((LOWEST + position * (HIGHEST - LOWEST)) / 5) * 5

/** How tall each price bar is in Figma. */
const bars = [14, 22, 30, 48, 60, 40, 52, 34, 20, 26, 12, 8]

const types: { id: FilterState['type']; label: string; icon?: IconName }[] = [
  { id: 'any', label: 'Any' },
  { id: 'daytime', label: 'Daytime', icon: 'sun' },
  { id: 'night', label: 'Night out', icon: 'moon' },
  { id: 'teams', label: 'Teams', icon: 'users' },
  { id: 'surprise', label: 'Surprise', icon: 'gift' },
]

export function Filters() {
  const { state, update } = usePrototype()
  const [filters, setFilters] = useState(state.filters)
  const navigate = useNavigate()
  const goBack = useGoBack()
  const fromResults = useLocation().state?.from === 'results'
  const change = (part: Partial<FilterState>) => setFilters({ ...filters, ...part })
  const [low, high] = filters.price
  const count = findDays(filters).length

  const show = () => {
    update({ filters })
    if (fromResults && count > 0) navigate(-1)
    else navigate(count > 0 ? '/results' : '/results/none', { replace: true })
  }

  return (
    <BottomSheet label="Filters" tight onClose={goBack}>
      <div className="sheet-title">
        <h2 className="type-t3">Filters</h2>
        <IconTile icon="close" tone="soft" shape="control" label="Close" onClick={goBack} />
      </div>
      <Stepper
        label="Group size" unit="people" min={2} max={30}
        value={filters.people} onChange={(people) => change({ people })}
      />
      <div className="price-filter">
        <div className="sheet-title type-headline">
          <h3 className="type-headline">Price per person</h3>
          <span>{pounds(low)} – {pounds(high)}</span>
        </div>
        <Histogram bars={bars} from={toPosition(low)} to={toPosition(high)} />
        <RangeSlider
          low={{
            position: toPosition(low), label: 'Lowest price', valueText: pounds(low),
            onMove: (p) => change({ price: [Math.min(toPrice(p), high - 5), high] }),
          }}
          high={{
            position: toPosition(high), label: 'Highest price', valueText: pounds(high),
            onMove: (p) => change({ price: [low, Math.max(toPrice(p), low + 5)] }),
          }}
        />
      </div>
      <Section title="Type of day" tight>
        <Group row>
          {types.map(({ id, label, icon }) => (
            <Chip key={id} icon={icon} active={filters.type === id} onClick={() => change({ type: id })}>
              {label}
            </Chip>
          ))}
        </Group>
      </Section>
      <Section title="When" tight>
        <CardRow>
          {whens.map(({ id, name, dates }) => (
            <ChoiceTile
              key={id} title={name} sub={dates}
              selected={filters.when === id} onSelect={() => change({ when: id })}
            />
          ))}
        </CardRow>
      </Section>
      <div className="sheet-buttons">
        <Button variant="soft" onClick={() => setFilters(startingFilters)}>Reset</Button>
        <Button onClick={show}>Show {daysOut(count)}</Button>
      </div>
    </BottomSheet>
  )
}
