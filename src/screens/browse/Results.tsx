import { Navigate, useNavigate } from 'react-router-dom'
import { ResultCard } from '../../components/ExperienceCards'
import { IconTile } from '../../components/IconTile'
import { Pill } from '../../components/Pill'
import { Screen } from '../../components/Screen'
import { SearchSummary } from '../../components/SearchBar'
import { daysOut, findDays, whens } from '../../data/browse'
import { pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSaved } from '../../state/useSaved'
import './Browse.css'

export function Results() {
  const { filters } = usePrototype().state
  const { isSaved, toggle } = useSaved()
  const navigate = useNavigate()
  const days = findDays(filters)
  const [low, high] = filters.price
  const when = whens.find((w) => w.id === filters.when)!
  const openFilters = () => navigate('/explore/filters', { state: { from: 'results' } })

  if (days.length === 0) return <Navigate to="/results/none" replace />
  return (
    <Screen tab="Explore">
      <div className="results-list">
        <div className="results-header">
          <IconTile icon="back" shape="control" label="Back" onClick={() => navigate('/explore')} />
          <SearchSummary
            title={daysOut(days.length)}
            sub={`${filters.people} people · ${pounds(low)}–${pounds(high)} · ${when.name}`}
            onClick={() => navigate('/search')}
          />
          <IconTile icon="sliders" tone="ink" shape="control" label="Filters" onClick={openFilters} />
        </div>
        <div className="sheet-title">
          <span className="quiet type-label">Best match first</span>
          {/* TODO(decision): there's no design for the sort options, so this doesn't open anything */}
          <Pill icon="sliders">Sort</Pill>
        </div>
        {days.map((day) => (
          <ResultCard
            key={day.id}
            photo={day.photo}
            match={day.match}
            title={day.name}
            sub={day.sub}
            price={pounds(day.price)}
            free={day.free}
            saved={isSaved(day.id)}
            onSave={() => toggle(day.id)}
            onOpen={() => navigate(`/experience/${day.id}`)}
          />
        ))}
      </div>
    </Screen>
  )
}
