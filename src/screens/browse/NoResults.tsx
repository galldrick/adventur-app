import { useNavigate } from 'react-router-dom'
import { AvatarStack } from '../../components/Avatar'
import { Collage, CollageItem, CollagePhoto } from '../../components/Collage'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { startingFilters, type Filters } from '../../state/prototype'
import { usePrototype } from '../../state/PrototypeProvider'
import './Browse.css'

export function NoResults() {
  const { update } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack()

  // Starts from the usual filters, so the suggestion always leads to something
  const loosen = (change: Partial<Filters>) => {
    update({ filters: { ...startingFilters, ...change } })
    navigate('/results', { replace: true })
  }

  return (
    <Screen tab="Explore">
      <TopNav title="No exact matches" onLeft={goBack} />
      <Collage height={170}>
        <CollagePhoto photo="run" faded width={110} height={140} x={79.2} y={11.7} tilt={-8} />
        <CollagePhoto photo="chips" width={110} height={140} x={152.4} y={15.4} tilt={6} />
        <CollageItem x={250} y={96}><span className="count-badge type-t2">0</span></CollageItem>
      </Collage>
      <Heading title="Nothing fits all three" text="One small change and you’ve got options." />
      <ListRow
        surface="soft"
        leading={<IconTile icon="pound" />}
        title="Raise budget to £100"
        sub={<span className="good">+2 days out</span>}
        trailing={<AvatarStack photos={['chips', 'flash']} size={32} />}
        onClick={() => loosen({ price: [25, 100] })}
      />
      <ListRow
        surface="soft"
        leading={<IconTile icon="users" />}
        title="Allow up to 24 people"
        sub={<span className="good">+1 day out</span>}
        trailing={<AvatarStack photos={['champ']} size={32} />}
        onClick={() => loosen({ people: 24 })}
      />
    </Screen>
  )
}
