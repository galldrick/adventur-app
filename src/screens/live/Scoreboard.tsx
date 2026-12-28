import { FeedRow, Podium } from '../../components/GameParts'
import { Pill } from '../../components/Pill'
import { Group, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { challenges, teams } from '../../data/game'
import { currentScores } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

export function Scoreboard() {
  const { state } = usePrototype()
  const goBack = useGoBack('/game')
  const [toast, , lunch] = challenges
  return (
    <Screen surface="ink">
      <TopNav onDark title={<Pill variant="yellow" icon="zap">Live</Pill>} onLeft={goBack} />
      <Podium scores={currentScores(state)} />
      <Group>
        <h2 className="type-headline">Latest</h2>
        <FeedRow photo={toast.photo} title={`${teams.two.name} · ${toast.name}`} when="2m ago" points={toast.points} />
        {state.game.lunchDone && (
          <FeedRow photo={lunch.photo} title={`${teams.one.name} · ${lunch.short}`} when="6m ago" points={lunch.points} />
        )}
      </Group>
    </Screen>
  )
}
