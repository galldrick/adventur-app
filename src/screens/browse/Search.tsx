import { useLayoutEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Chip } from '../../components/Chip'
import { ListRow } from '../../components/ListRow'
import { PriceHighlight } from '../../components/PriceHighlight'
import { Group, Screen, Section } from '../../components/Screen'
import { SearchInput } from '../../components/SearchBar'
import { Thumb } from '../../components/Thumb'
import { TextButton } from '../../components/Tiles'
import { useGoBack } from '../../components/useGoBack'
import { findDays } from '../../data/browse'
import { experiences, type ExperienceId } from '../../data/experiences'
import type { PhotoName } from '../../components/images'
import { pounds } from '../../state/derived'
import { startingFilters } from '../../state/prototype'
import { usePrototype } from '../../state/PrototypeProvider'
import './Browse.css'

type Hit = { id?: ExperienceId; name: string; sub: string; price: number; photo?: PhotoName }

const all: Hit[] = [
  ...Object.values(experiences),
  // TODO(decision): only appears in Figma's search results. It has no page, so it isn't tappable.
  { name: 'Pub Quiz Crawl', sub: 'Teams · 3 hrs', price: 35, photo: 'flash' },
]

export function Search() {
  const { update } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [showRecent, setShowRecent] = useState(true)
  const input = useRef<HTMLInputElement>(null)

  // Opens the keyboard straight away, as in Figma
  useLayoutEffect(() => input.current?.focus({ preventScroll: true }), [])

  const wanted = query.trim().toLowerCase()
  const hits = wanted
    ? all.filter((e) => `${e.name} ${e.sub}`.toLowerCase().includes(wanted)).sort((a, b) => a.price - b.price)
    : []

  const results = (filters = startingFilters) => {
    update({ filters })
    navigate(findDays(filters).length ? '/results' : '/results/none')
  }
  const recent = [
    { label: 'Pub Golf for 12', go: () => navigate('/experience/pub-golf') },
    {
      label: 'Saturday, under £50',
      go: () => results({ ...startingFilters, price: [25, 50] }),
    },
    { label: 'Birthday', go: () => results() },
  ]

  return (
    <Screen>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (wanted) navigate(hits.length ? '/results' : '/results/none')
        }}
      >
        <SearchInput
          inputRef={input}
          value={query}
          placeholder="Search days out"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          onChange={(e) => setQuery(e.target.value)}
          aside={<TextButton onClick={goBack}>Cancel</TextButton>}
        />
      </form>
      {hits.length > 0 && (
        <Section title="Experiences">
          <div className="search-hits">
            {hits.map(({ id, name, sub, price, photo }) => (
              <ListRow
                key={name}
                leading={<Thumb photo={photo} width={56} />}
                title={name}
                sub={sub}
                trailing={<PriceHighlight amount={pounds(price)} small />}
                onClick={id && (() => navigate(`/experience/${id}`))}
              />
            ))}
          </div>
        </Section>
      )}
      {showRecent && (
        <Section
          title="Recent"
          aside={<TextButton quiet onClick={() => setShowRecent(false)}>Clear</TextButton>}
        >
          <Group row>
            {recent.map(({ label, go }) => <Chip key={label} icon="history" onClick={go}>{label}</Chip>)}
          </Group>
        </Section>
      )}
    </Screen>
  )
}
